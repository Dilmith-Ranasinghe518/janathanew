import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Order from '@/models/Order';
import Part from '@/models/Part';

export async function GET() {
  try {
    await connectToDatabase();
    const orders = await Order.find({}).sort({ createdAt: -1 }).limit(100).lean();
    return NextResponse.json({ success: true, data: orders });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch orders';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const { customerName, phone, email, district, deliveryAddress, items, paymentMethod, notes } = body;

    if (!customerName || !phone || !district || !deliveryAddress || !items || !items.length) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required checkout fields' },
        { status: 400 }
      );
    }

    const subtotalLKR = items.reduce(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (sum: number, item: any) => sum + item.priceLKR * item.quantity,
      0
    );
    const deliveryFeeLKR = district.toLowerCase().includes('colombo') ? 450 : 650;
    const totalLKR = subtotalLKR + deliveryFeeLKR;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `JMS-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${randomDigits}`;

    const newOrder = await Order.create({
      orderNumber,
      customerName,
      phone,
      email,
      district,
      deliveryAddress,
      notes,
      items,
      subtotalLKR,
      deliveryFeeLKR,
      totalLKR,
      paymentMethod: paymentMethod || 'cash_on_delivery',
      status: 'pending',
    });

    // Optionally decrement stock for ordered items
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    for (const item of items) {
      if (item.partId) {
        await Part.findByIdAndUpdate(item.partId, {
          $inc: { stock: -item.quantity },
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Order created successfully',
      data: newOrder,
    }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to create order';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
