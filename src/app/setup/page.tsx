"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, writeBatch, collection } from "firebase/firestore";
import { initialProductList, initialStaffList } from "@/lib/mock-data";

export default function SetupPage() {
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLog((prev) => [...prev, msg]);
  };

  const runSetup = async () => {
    setLoading(true);
    setLog([]);
    addLog("Starting setup...");

    try {
      // 1. Create Users
      addLog("Creating users...");
      const usersToCreate = [
        { email: "ceo@ceos.com", password: "password123", role: "ceo", name: "CEO (ผู้บริหาร)" },
        { email: "manager@ceos.com", password: "password123", role: "manager", name: "Manager (ผู้จัดการ)" },
        { email: "staff@ceos.com", password: "password123", role: "staff", name: "Staff (พนักงาน)" },
      ];

      for (const u of usersToCreate) {
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, u.email, u.password);
          const uid = userCredential.user.uid;
          
          // Save role in Firestore
          await setDoc(doc(db, "users", uid), {
            email: u.email,
            role: u.role,
            name: u.name,
            createdAt: new Date()
          });
          addLog(`✅ Created user: ${u.email} (${u.role})`);
        } catch (e: any) {
          if (e.code === "auth/email-already-in-use") {
            addLog(`⚠️ User ${u.email} already exists. Skipping.`);
          } else {
            addLog(`❌ Error creating user ${u.email}: ${e.message}`);
          }
        }
      }

      // 2. Seed Products
      addLog("Seeding products...");
      const batch = writeBatch(db);
      const productsRef = collection(db, "products");
      
      initialProductList.forEach((product) => {
        const docRef = doc(productsRef, product.id);
        batch.set(docRef, product);
      });

      await batch.commit();
      addLog(`✅ Seeded ${initialProductList.length} products to Firestore.`);

      // 3. Seed Staff (Optional, for Manager to see)
      addLog("Seeding staff list...");
      const staffBatch = writeBatch(db);
      const staffRef = collection(db, "staffs");
      
      initialStaffList.forEach((staff) => {
        const docRef = doc(staffRef, staff.id);
        staffBatch.set(docRef, staff);
      });

      await staffBatch.commit();
      addLog(`✅ Seeded ${initialStaffList.length} staffs to Firestore.`);

      addLog("🎉 Setup completed successfully!");
    } catch (error: any) {
      addLog(`❌ Fatal Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Database Setup (Firebase)</h1>
      <p className="text-muted-foreground">This page will seed initial users and mock data to your Firestore database.</p>
      
      <button 
        onClick={runSetup} 
        disabled={loading}
        className="bg-primary text-white px-6 py-2 rounded-lg font-bold disabled:opacity-50"
      >
        {loading ? "Running Setup..." : "Run Setup"}
      </button>

      <div className="bg-black text-green-400 p-4 rounded-lg h-96 overflow-y-auto font-mono text-sm">
        {log.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
        {log.length === 0 && <span className="opacity-50">Waiting to start...</span>}
      </div>
    </div>
  );
}
