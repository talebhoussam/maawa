import { NextResponse } from 'next/server';
import { z } from 'zod';
import { rateLimit } from '@/lib/api-helpers';

// Dummy data for payouts
const payouts = [
  { id: 1, userId: 'user-1', amount: 100, status: 'pending' },
  { id: 2, userId: 'user-2', amount: 200, status: 'completed' },
];

const limiter = rateLimit();

export async function GET(request: Request) {
  const res = await limiter.check(request, 10, 'CACHE_TOKEN');
  if (res) return res;

  // In a real app, you'd fetch this from a database
  return NextResponse.json(payouts);
}

const payoutSchema = z.object({
  userId: z.string(),
  amount: z.number().positive(),
});

export async function POST(request: Request) {
  const res = await limiter.check(request, 5, 'CACHE_TOKEN');
  if (res) return res;

  try {
    const json = await request.json();
    const newPayout = payoutSchema.parse(json);

    // In a real app, you'd save this to a database
    const payout = { id: payouts.length + 1, ...newPayout, status: 'pending' };
    payouts.push(payout);

    return NextResponse.json(payout, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
