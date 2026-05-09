'use client';

import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy, Timestamp, doc, getDoc, onSnapshot } from 'firebase/firestore';
import { User } from 'firebase/auth';

// Minimal user type, adapt as needed
export interface MaawaUser {
  uid: string;
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
  role?: 'client' | 'artisan';
  maawaCoinBalance?: number;
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, loading };
}

// Hook to get all users for admin
export function useAdminUsers() {
  const [users, setUsers] = useState<MaawaUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'users'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const usersData: MaawaUser[] = [];
      querySnapshot.forEach((doc) => {
        usersData.push({ uid: doc.id, ...doc.data() } as MaawaUser);
      });
      setUsers(usersData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching users:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { users, loading };
}


interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  desc: string;
  date: string; // Or Date object
}

export function useWallet() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWalletData = async () => {
      try {
        const response = await fetch('/api/wallet');
        const data = await response.json();
        setTransactions(data.transactions);
      } catch (error) {
        console.error('Error fetching wallet data:', error);
      }
      setLoading(false);
    };

    fetchWalletData();
  }, []);

  return { transactions, loading };
}


export interface PayoutRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  status: 'pending' | 'completed' | 'rejected';
  requestedAt: Timestamp;
  processedAt?: Timestamp;
}

// MOCK Data
const mockPayouts: PayoutRequest[] = [
  {
    id: 'payout1',
    userId: 'user123',
    userName: 'Artisan John',
    amount: 15000,
    status: 'pending',
    requestedAt: Timestamp.fromDate(new Date('2024-05-23T10:00:00Z')),
  },
  {
    id: 'payout2',
    userId: 'user456',
    userName: 'Plumber Jane',
    amount: 22000,
    status: 'pending',
    requestedAt: Timestamp.fromDate(new Date('2024-05-24T14:30:00Z')),
  },
  {
    id: 'payout3',
    userId: 'user789',
    userName: 'Electrician Mike',
    amount: 8000,
    status: 'completed',
    requestedAt: Timestamp.fromDate(new Date('2024-05-20T09:00:00Z')),
    processedAt: Timestamp.fromDate(new Date('2024-05-21T11:00:00Z')),
  },
];

export function usePayouts() {
  const [payouts, setPayouts] = useState<PayoutRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch payouts
    setTimeout(() => {
      setPayouts(mockPayouts);
      setLoading(false);
    }, 800);
  }, []);

  return { payouts, loading };
}
