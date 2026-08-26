"use client";

import { useState } from "react";
import { collection, writeBatch, doc } from "firebase/firestore";
import { signInAnonymously } from "firebase/auth";
import { db, auth } from "@/lib/firebase";
import {
  bubbleTeaInventory,
  salesByPeriod,
  salesOrderHistory,
  initialExpenses,
  plPeriodSummary,
  profitLossMonthly,
  expenseBreakdown,
  initialStaffList,
  initialWeeklySchedule,
  initialProductList,
  menuCategories,
  productsByCategory,
  sweetnessPreferences,
  recentOrders
} from "@/lib/mock-data";

export default function SeedPage() {
  const [status, setStatus] = useState("Idle");
  const [error, setError] = useState("");

  const handleSeed = async () => {
    setStatus("Authenticating...");
    setError("");
    try {
      // Authenticate anonymously to bypass Firebase rules securely
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }
      
      setStatus("Seeding...");
      // 1. Seed Inventory
      await seedCollection("inventory", bubbleTeaInventory);
      
      // 2. Seed Financials / Summaries (storing as documents in 'dashboard_data' collection for now)
      const summaryBatch = writeBatch(db);
      summaryBatch.set(doc(db, "dashboard_data", "salesByPeriod"), salesByPeriod);
      summaryBatch.set(doc(db, "dashboard_data", "plPeriodSummary"), plPeriodSummary);
      summaryBatch.set(doc(db, "dashboard_data", "expenseBreakdown"), { data: expenseBreakdown });
      summaryBatch.set(doc(db, "dashboard_data", "profitLossMonthly"), { data: profitLossMonthly });
      summaryBatch.set(doc(db, "dashboard_data", "menuCategories"), { data: menuCategories });
      summaryBatch.set(doc(db, "dashboard_data", "productsByCategory"), productsByCategory);
      summaryBatch.set(doc(db, "dashboard_data", "sweetnessPreferences"), { data: sweetnessPreferences });
      await summaryBatch.commit();

      // 3. Seed other collections
      await seedCollection("orders", salesOrderHistory);
      await seedCollection("recent_orders", recentOrders);
      await seedCollection("expenses", initialExpenses);
      await seedCollection("staff", initialStaffList);
      await seedCollection("schedules", initialWeeklySchedule);
      await seedCollection("products", initialProductList);

      setStatus("Seeding complete! Check Firebase Console.");
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      setStatus("Error");
    }
  };

  const seedCollection = async (collectionName: string, dataArray: any[]) => {
    // Firestore batch writes are limited to 500 operations
    const chunks = [];
    for (let i = 0; i < dataArray.length; i += 400) {
      chunks.push(dataArray.slice(i, i + 400));
    }

    for (const chunk of chunks) {
      const batch = writeBatch(db);
      chunk.forEach((item) => {
        const id = item.id || Math.random().toString(36).substring(2, 15);
        const ref = doc(db, collectionName, id);
        batch.set(ref, item);
      });
      await batch.commit();
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Database Seeding Tool</h1>
      <p className="mb-4 text-slate-600">This page will upload all data from mock-data.ts to Firebase Firestore.</p>
      
      <button 
        onClick={handleSeed}
        disabled={status === "Seeding..."}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        Start Seeding Data
      </button>

      <div className="mt-8 p-4 bg-slate-100 rounded">
        <strong>Status: </strong> {status}
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>
    </div>
  );
}
