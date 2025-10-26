'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { useCartStore } from '@/store/cart-store';
import Image from 'next/image';

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, updateDays, getTotalAmount, clearCart } = useCartStore();
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    startDate: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const totalAmount = getTotalAmount();

  const handleCheckout = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.startDate) {
      alert('Please fill in all customer details');
      return;
    }

    if (items.length === 0) {
      alert('Your cart is empty');
      return;
    }

    setIsProcessing(true);

    try {
      // Create order
      const orderResponse = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: totalAmount,
          items,
          customerInfo,
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      // Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_dummy',
        amount: orderData.amount,
        currency: 'INR',
        name: 'CE Rentals',
        description: 'Equipment Rental Booking',
        order_id: orderData.id,
        handler: async function (response: any) {
          try {
            const verifyResponse = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                customerInfo,
                items,
                amount: totalAmount,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (verifyResponse.ok) {
              clearCart();
              router.push(`/booking-success?bookingId=${verifyData.bookingId}`);
            } else {
              alert('Payment verification failed. Please contact support.');
            }
          } catch (error) {
            console.error('Verification error:', error);
            alert('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: customerInfo.name,
          email: customerInfo.email,
          contact: customerInfo.phone,
        },
        theme: {
          color: '#f97316',
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to process checkout. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="container-custom">
          <h1 className="text-3xl font-bold text-secondary mb-8">Your Cart</h1>

          {items.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
              <p className="text-gray-600 mb-6">Add some equipment to get started</p>
              <button
                onClick={() => router.push('/')}
                className="bg-primary hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Browse Equipment
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map(item => (
                  <div key={item.equipment.id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex gap-4">
                      <div className="relative w-32 h-32 flex-shrink-0">
                        <Image
                          src={item.equipment.image}
                          alt={item.equipment.name}
                          fill
                          className="object-cover rounded"
                        />
                      </div>

                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-lg font-bold text-secondary">
                              {item.equipment.name}
                            </h3>
                            <p className="text-sm text-gray-500">{item.equipment.category}</p>
                          </div>
                          <button
                            onClick={() => removeItem(item.equipment.id)}
                            className="text-red-500 hover:text-red-700 font-semibold"
                          >
                            Remove
                          </button>
                        </div>

                        <p className="text-gray-600 text-sm mb-4">{item.equipment.description}</p>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="text-xs text-gray-600 block mb-1">Quantity</label>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(item.equipment.id, parseInt(e.target.value) || 1)
                              }
                              className="w-full border rounded px-3 py-2"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-600 block mb-1">Days</label>
                            <input
                              type="number"
                              min="1"
                              value={item.days}
                              onChange={(e) =>
                                updateDays(item.equipment.id, parseInt(e.target.value) || 1)
                              }
                              className="w-full border rounded px-3 py-2"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-600 block mb-1">Subtotal</label>
                            <div className="text-lg font-bold text-primary pt-2">
                              ₹{(item.equipment.pricePerDay * item.quantity * item.days).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout Form */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow p-6 sticky top-24">
                  <h2 className="text-xl font-bold mb-4">Customer Details</h2>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-sm text-gray-700 block mb-1">Full Name *</label>
                      <input
                        type="text"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                        className="w-full border rounded px-3 py-2"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-700 block mb-1">Email *</label>
                      <input
                        type="email"
                        value={customerInfo.email}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                        className="w-full border rounded px-3 py-2"
                        placeholder="john@example.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-700 block mb-1">Phone *</label>
                      <input
                        type="tel"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                        className="w-full border rounded px-3 py-2"
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm text-gray-700 block mb-1">Start Date *</label>
                      <input
                        type="date"
                        value={customerInfo.startDate}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, startDate: e.target.value })
                        }
                        className="w-full border rounded px-3 py-2"
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between text-lg font-semibold mb-2">
                      <span>Total Amount:</span>
                      <span className="text-primary">₹{totalAmount.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-gray-500">Includes all equipment for specified duration</p>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={isProcessing}
                    className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? 'Processing...' : 'Proceed to Payment'}
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    Secure payment powered by Razorpay
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
