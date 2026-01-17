'use client';

import { useState } from 'react';
import CarCard from './CarCard';
import { ChevronRight } from 'lucide-react';

const cars = [
  {
    id: 1,
    name: "Mercedes-Benz S-Class",
    model: "2023 S 500",
    category: "Luxury",
    price: 299,
    seats: 5,
    image: "https://images.unsplash.com/photo-1563720223484-21c6c2d3cde5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Porsche 911",
    model: "2023 Carrera",
    category: "Sports",
    price: 399,
    seats: 2,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Tesla Model X",
    model: "2023 Long Range",
    category: "Electric",
    price: 249,
    seats: 7,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Range Rover Sport",
    model: "2023 HSE",
    category: "SUV",
    price: 279,
    seats: 5,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "BMW 7 Series",
    model: "2023 740i",
    category: "Luxury",
    price: 269,
    seats: 5,
    image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Audi R8",
    model: "2023 V10",
    category: "Sports",
    price: 599,
    seats: 2,
    image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const categories = ['All', 'Luxury', 'Sports', 'SUV', 'Electric'];

export default function CarGrid() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4">
            <span className="text-sm text-white">PREMIUM SELECTION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            Our <span className="text-blue-500">Premium</span> Fleet
          </h2>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
            Choose from our selection of luxury, sports, and family vehicles.
          </p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-10">
          {categories.map((category) => (
            <button 
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-xs sm:text-sm ${
                activeCategory === category
                  ? 'bg-white text-black'
                  : 'text-gray-300 bg-white/5 hover:bg-white/10 border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Car Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        
        {/* View More Button */}
        <div className="text-center mt-8 md:mt-12">
          <button className="group flex items-center justify-center gap-3 px-6 py-3 md:px-8 md:py-4 mx-auto border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors">
            <span className="text-base md:text-lg font-semibold">View All Vehicles</span>
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}