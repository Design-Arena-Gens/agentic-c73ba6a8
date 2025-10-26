import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      customerInfo,
      items,
      amount,
    } = body;

    // Verify signature
    const keySecret = process.env.RAZORPAY_KEY_SECRET || 'dummy_secret';
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // Create booking record
    const bookingId = `BOOK${Date.now()}`;
    const booking = {
      id: bookingId,
      items,
      totalAmount: amount,
      startDate: customerInfo.startDate,
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      customerPhone: customerInfo.phone,
      status: 'confirmed',
      paymentId: razorpay_payment_id,
      createdAt: new Date().toISOString(),
    };

    // In production, save to database
    console.log('Booking created:', booking);

    return NextResponse.json({
      success: true,
      bookingId,
      message: 'Payment verified successfully',
    });
  } catch (error: any) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { error: error.message || 'Payment verification failed' },
      { status: 500 }
    );
  }
}
