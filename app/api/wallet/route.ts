import { NextResponse } from 'next/server';
import { rateLimit } from '@/lib/api-helpers';

// Dummy data for wallet transactions
const transactions = [
  { id: 1, type: 'credit', amount: 500, desc: 'Dépôt initial', date: 'Hier' },
  { id: 2, type: 'debit', amount: 100, desc: 'Paiement de service', date: 'Aujourd\'hui' },
];

const limiter = rateLimit();

export async function GET(request: Request) {
  const res = await limiter.check(request, 10, 'CACHE_TOKEN');
  if (res) return res;

  // In a real app, you'd fetch this from a database for the logged-in user
  return NextResponse.json({ balance: 400, transactions });
}
