import { NextResponse } from 'next/server';
import { checkUser } from '@/lib/checkUser';

export async function GET() {
  try {
    const user = await checkUser();

    if (!user) {
      return NextResponse.json(
        { error: 'User not authenticated' },
        { status: 401 }
      );
    }

    return NextResponse.json(user, { status: 200 });
  } catch (err) {
    console.error('GET /api/users/current error:', err);
    return NextResponse.json(
      { error: 'Failed to get user' },
      { status: 500 }
    );
  }
}

