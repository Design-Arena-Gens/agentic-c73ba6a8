export interface Equipment {
  id: string;
  name: string;
  category: string;
  description: string;
  pricePerDay: number;
  image: string;
  specifications: string[];
  available: boolean;
}

export interface CartItem {
  equipment: Equipment;
  quantity: number;
  days: number;
}

export interface Booking {
  id: string;
  items: CartItem[];
  totalAmount: number;
  startDate: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  paymentId?: string;
  createdAt: string;
}

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}
