import { NextResponse } from "next/server";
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

export async function GET() {
  try {
    // Authenticate anonymously
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }
    
    // 1. Seed Inventory
    await seedCollection("inventory", bubbleTeaInventory);
    
    // 2. Seed Financials / Summaries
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

    return NextResponse.json({ message: "Seeding complete!" });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

async function seedCollection(collectionName: string, dataArray: any[]) {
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
}
