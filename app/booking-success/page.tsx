'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';

function BookingSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookingId = searchParams.get('bookingId');

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-2xl w-full text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-12 h-12 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-gray-600 text-lg">Your payment was successful</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Booking ID:</span>
            <span className="font-mono font-bold text-lg text-primary">{bookingId}</span>
          </div>
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600">
              A confirmation email has been sent to your registered email address with all the
              booking details and next steps.
            </p>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex items-start text-left space-x-3">
            <div className="text-2xl">📧</div>
            <div>
              <h3 className="font-semibold text-gray-800">Check Your Email</h3>
              <p className="text-sm text-gray-600">
                Booking confirmation and invoice sent to your email
              </p>
            </div>
          </div>
          <div className="flex items-start text-left space-x-3">
            <div className="text-2xl">📞</div>
            <div>
              <h3 className="font-semibold text-gray-800">We'll Contact You</h3>
              <p className="text-sm text-gray-600">
                Our team will reach out to coordinate delivery details
              </p>
            </div>
          </div>
          <div className="flex items-start text-left space-x-3">
            <div className="text-2xl">🚚</div>
            <div>
              <h3 className="font-semibold text-gray-800">Equipment Delivery</h3>
              <p className="text-sm text-gray-600">
                Equipment will be delivered on your selected start date
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => router.push('/')}
            className="flex-1 bg-primary hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition"
          >
            Browse More Equipment
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition"
          >
            Print Receipt
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-6">
          Need help? Contact us at support@cerentals.com or call +91 98765 43210
        </p>
      </div>
    </main>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <BookingSuccessContent />
    </Suspense>
  );
}
