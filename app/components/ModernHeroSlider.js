'use client';

import { useState, useEffect } from 'react';
import { ChevronRight, Star } from 'lucide-react';

const headlines = [
  {
    id: 1,
    main: "Want To Hire A Car?",
    sub: "Call Us.",
    color: "#3B82F6", // Blue
    features: ["Instant Booking", "24/7 Support", "No Hidden Fees"]
  },
  {
    id: 2,
    main: "Go Anywhere",
    sub: "Adventure-ready vehicles delivered to you.",
    color: "#10B981", // Green
    features: ["Flexible Rentals", "Free Cancellation", "All-Inclusive"]
  },
  {
    id: 3,
    main: "Elite Experience",
    sub: "Luxury redefined. Service unmatched.",
    color: "#8B5CF6", // Purple
    features: ["Concierge Service", "Premium Fleet", "VIP Treatment"]
  },
  {
    id: 4,
    main: "Smart Mobility",
    sub: "Your journey, simplified.",
    color: "#EF4444", // Red
    features: ["Easy Booking", "Quick Pickup", "Simple Returns"]
  }
];

export default function SimpleHero() {
  const [currentHeadline, setCurrentHeadline] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % headlines.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const current = headlines[currentHeadline];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-900 to-black">
      
      {/* Simple Black Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Main Content Container */}
      <div className="relative container mx-auto px-4 md:px-8 min-h-screen flex flex-col items-center justify-center text-center">
        
        {/* Premium Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-white">Premium Car Rental Service</span>
          </div>
        </div>

        {/* Headline Section - Centered */}
        <div className="w-full max-w-4xl mb-12">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            {current.main}
          </h1>
          
          {/* Sub Headline */}
          <p className="text-xl sm:text-2xl text-gray-300">
            {current.sub}
          </p>
          
          {/* Headline Indicator Dots - Centered */}
          <div className="flex justify-center items-center gap-3 mt-8">
            {headlines.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentHeadline(index)}
                className="group"
              >
                <div 
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentHeadline ? '' : 'bg-gray-600 group-hover:bg-gray-500'
                  }`}
                  style={{
                    backgroundColor: index === currentHeadline ? current.color : undefined
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Features - Centered */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {current.features.map((feature, index) => (
              <div
                key={index}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10"
              >
                <span className="text-white text-sm md:text-base">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section - Centered */}
        <div className="space-y-8 w-full max-w-md">
          {/* Main CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors w-full sm:w-auto"
              style={{ border: `2px solid ${current.color}` }}
            >
              <span className="text-lg font-semibold">Book Your Ride</span>
              <ChevronRight className="w-5 h-5" />
            </button>
            
            <button className="px-8 py-4 border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors w-full sm:w-auto">
              Browse Fleet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}