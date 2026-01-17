'use client';

import { Users } from 'lucide-react';

export default function CarCard({ car }) {
  return (
    <div className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-all duration-300">
      {/* Image Container */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1.5 bg-black/70 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
            {car.category}
          </span>
        </div>
        
        {/* Price Badge */}
        <div className="absolute top-4 right-4">
          <div className="flex items-baseline bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg">
            <span className="text-xl font-bold text-white">${car.price}</span>
            <span className="text-sm text-gray-300 ml-1">/day</span>
          </div>
        </div>
      </div>
      
      {/* Content - Simplified */}
      <div className="p-4 sm:p-6">
        {/* Car Info */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white mb-1">{car.name}</h3>
          <p className="text-gray-400 text-sm mb-4">{car.model}</p>
          
          {/* Seats */}
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-white">{car.seats} Seats</span>
          </div>
        </div>
        
        {/* Reserve Button */}
        <button className="w-full py-3 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-medium text-lg">
          Reserve Now
        </button>
      </div>
    </div>
  );
}