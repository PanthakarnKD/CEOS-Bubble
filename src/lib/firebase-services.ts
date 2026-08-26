import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  limit,
  DocumentData,
  QuerySnapshot,
  DocumentSnapshot
} from 'firebase/firestore';
import { db } from './firebase';
import { 
  InventoryItem, 
  OrderHistoryItem, 
  ExpenseItem,
  RecentOrderItem
} from './mock-data'; // For types only

// ==========================================
// Generic Subscriptions (Real-time updates)
// ==========================================

export function subscribeToCollection<T>(
  collectionName: string, 
  callback: (data: T[]) => void
) {
  const q = query(collection(db, collectionName));
  return onSnapshot(q, (snapshot: QuerySnapshot<DocumentData>) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as T[];
    callback(data);
  });
}

export function subscribeToDocument<T>(
  collectionName: string, 
  docId: string, 
  callback: (data: T | null) => void
) {
  const docRef = doc(db, collectionName, docId);
  return onSnapshot(docRef, (docSnap: DocumentSnapshot<DocumentData>) => {
    if (docSnap.exists()) {
      callback({ id: docSnap.id, ...docSnap.data() } as T);
    } else {
      callback(null);
    }
  });
}

// ==========================================
// Specific Data Fetchers (One-time fetch)
// ==========================================

export async function fetchInventory(): Promise<InventoryItem[]> {
  const querySnapshot = await getDocs(collection(db, "inventory"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InventoryItem));
}

export async function fetchOrders(): Promise<OrderHistoryItem[]> {
  const q = query(collection(db, "orders"), orderBy("date", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as OrderHistoryItem));
}

export async function fetchDashboardData(docId: string): Promise<any> {
  const docRef = doc(db, "dashboard_data", docId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
}

// ==========================================
// Real-time Subscriptions specifically for hooks
// ==========================================

export function subscribeToInventory(callback: (data: InventoryItem[]) => void) {
  return subscribeToCollection<InventoryItem>("inventory", callback);
}

export function subscribeToRecentOrders(callback: (data: RecentOrderItem[]) => void) {
  const q = query(collection(db, "recent_orders"), orderBy("time", "desc"), limit(10));
  return onSnapshot(q, (snapshot: QuerySnapshot<DocumentData>) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as RecentOrderItem[];
    callback(data);
  });
}

export function subscribeToExpenses(callback: (data: ExpenseItem[]) => void) {
  return subscribeToCollection<ExpenseItem>("expenses", callback);
}
