'use client';

import { Equipment } from '@/types';
import { useCartStore } from '@/store/cart-store';
import { useState } from 'react';
import Image from 'next/image';

interface EquipmentCardProps {
  equipment: Equipment;
}

export default function EquipmentCard({ equipment }: EquipmentCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [days, setDays] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = () => {
    addItem(equipment, days);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
      <div className="relative h-48 w-full">
        <Image
          src={equipment.image}
          alt={equipment.name}
          fill
          className="object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
            {equipment.category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-secondary mb-2">{equipment.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{equipment.description}</p>

        <div className="mb-4">
          <h4 className="font-semibold text-sm text-gray-700 mb-2">Specifications:</h4>
          <ul className="text-xs text-gray-600 space-y-1">
            {equipment.specifications.slice(0, 3).map((spec, idx) => (
              <li key={idx} className="flex items-center">
                <span className="text-primary mr-2">•</span>
                {spec}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold text-primary">
              ₹{equipment.pricePerDay.toLocaleString()}
            </span>
            <span className="text-gray-500 text-sm">per day</span>
          </div>

          <div className="mb-3">
            <label className="text-sm text-gray-700 block mb-1">Rental Duration:</label>
            <input
              type="number"
              min="1"
              value={days}
              onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              placeholder="Days"
            />
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-primary hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-300 flex items-center justify-center"
            disabled={!equipment.available}
          >
            {equipment.available ? (
              showSuccess ? '✓ Added to Cart!' : 'Add to Cart'
            ) : (
              'Not Available'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
