import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    const validUsername = process.env.ADMIN_USERNAME || 'admin';
    const validPassword = process.env.ADMIN_PASSWORD || 'janatha2024';

    if (
      username?.trim() === validUsername &&
      password?.trim() === validPassword
    ) {
      return NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: {
          username: validUsername,
          role: 'Administrator',
        },
        token: `jms_sec_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Invalid username or password. Please try again.',
      },
      { status: 401 }
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Authentication service error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
