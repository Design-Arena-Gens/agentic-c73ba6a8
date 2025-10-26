'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import EquipmentCard from '@/components/EquipmentCard';
import { equipmentData, categories } from '@/lib/equipment-data';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEquipment = equipmentData.filter(equipment => {
    const matchesCategory = selectedCategory === 'All' || equipment.category === selectedCategory;
    const matchesSearch = equipment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         equipment.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
          <div className="container-custom">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Civil Engineering Equipment Rentals
            </h1>
            <p className="text-xl mb-6">
              Rent professional construction equipment for your projects
            </p>
            <div className="max-w-2xl">
              <input
                type="text"
                placeholder="Search equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-lg text-gray-800 text-lg focus:outline-none focus:ring-4 focus:ring-orange-300"
              />
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="bg-white border-b sticky top-[72px] z-40">
          <div className="container-custom py-4">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedCategory === 'All'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Equipment
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Equipment Grid */}
        <section className="container-custom py-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-secondary">
              {selectedCategory === 'All' ? 'All Equipment' : selectedCategory}
            </h2>
            <p className="text-gray-600">{filteredEquipment.length} items available</p>
          </div>

          {filteredEquipment.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEquipment.map(equipment => (
                <EquipmentCard key={equipment.id} equipment={equipment} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No equipment found matching your criteria</p>
            </div>
          )}
        </section>

        {/* Features */}
        <section className="bg-gray-100 py-16">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl mb-4">🚚</div>
                <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
                <p className="text-gray-600">Equipment delivered to your site on time</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">🔧</div>
                <h3 className="text-xl font-bold mb-2">Well Maintained</h3>
                <p className="text-gray-600">All equipment regularly serviced and inspected</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">💰</div>
                <h3 className="text-xl font-bold mb-2">Best Prices</h3>
                <p className="text-gray-600">Competitive rates with flexible rental periods</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary text-white py-8">
        <div className="container-custom text-center">
          <p>&copy; 2024 CE Rentals. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
