'use client';

import { useState, useEffect } from 'react';
import { 
  Car, 
  ChevronRight, 
  Search,
  Filter,
  Users,
  Calendar,
  Star
} from 'lucide-react';

const cars = [
  {
    id: 1,
    name: "Mercedes-Benz S-Class",
    model: "2023 S 500",
    category: "Luxury",
    price: 299,
    rating: 4.9,
    seats: 5,
    image: "https://images.unsplash.com/photo-1563720223484-21c6c2d3cde5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Premium Sound", "Heated Seats"]
  },
  {
    id: 2,
    name: "Porsche 911",
    model: "2023 Carrera",
    category: "Sports",
    price: 399,
    rating: 4.8,
    seats: 2,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Sport Mode", "Convertible"]
  },
  {
    id: 3,
    name: "Tesla Model X",
    model: "2023 Long Range",
    category: "Electric",
    price: 249,
    rating: 4.7,
    seats: 7,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Autopilot", "Panoramic Roof"]
  },
  {
    id: 4,
    name: "Range Rover Sport",
    model: "2023 HSE",
    category: "SUV",
    price: 279,
    rating: 4.6,
    seats: 5,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["4x4", "Navigation"]
  },
  {
    id: 5,
    name: "BMW 7 Series",
    model: "2023 740i",
    category: "Luxury",
    price: 269,
    rating: 4.8,
    seats: 5,
    image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Massage Seats", "Sunroof"]
  },
  {
    id: 6,
    name: "Audi R8",
    model: "2023 V10",
    category: "Sports",
    price: 599,
    rating: 4.9,
    seats: 2,
    image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Quattro", "Performance"]
  },
  {
    id: 7,
    name: "Lamborghini Huracan",
    model: "2023 EVO",
    category: "Super",
    price: 899,
    rating: 4.9,
    seats: 2,
    image: "https://images.unsplash.com/photo-1593941707882-a5bba5338fe2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Launch Control", "Convertible"]
  },
  {
    id: 8,
    name: "Rolls Royce Ghost",
    model: "2023 Extended",
    category: "Ultra Luxury",
    price: 1299,
    rating: 4.9,
    seats: 4,
    image: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Star Roof", "Handcrafted"]
  }
];

const categories = [
  { id: 'all', name: 'All Cars', count: 8 },
  { id: 'luxury', name: 'Luxury', count: 2 },
  { id: 'sports', name: 'Sports', count: 2 },
  { id: 'super', name: 'Super', count: 1 },
  { id: 'suv', name: 'SUV', count: 1 },
  { id: 'electric', name: 'Electric', count: 1 }
];

export default function FleetPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCars, setFilteredCars] = useState(cars);

  // Filter cars
  useEffect(() => {
    let result = cars;
    
    if (activeCategory !== 'all') {
      result = result.filter(car => car.category.toLowerCase() === activeCategory.toLowerCase());
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(car =>
        car.name.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.category.toLowerCase().includes(query)
      );
    }
    
    setFilteredCars(result);
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      {/* Hero */}
      <div className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Car className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-white">COMPLETE FLEET</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our <span className="text-blue-500">Premium</span> Collection
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Choose from our curated selection of premium vehicles for every occasion.
            </p>
            
            {/* Search */}
            <div className="relative max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search cars..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 pb-16 md:pb-24">
        {/* Categories */}
        <div className="mb-10">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-lg font-medium transition-all text-sm ${
                  activeCategory === cat.id
                    ? 'bg-white text-black'
                    : 'text-gray-300 bg-white/5 hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat.name}
                <span className="ml-2 text-xs opacity-75">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {filteredCars.length} {filteredCars.length === 1 ? 'Vehicle' : 'Vehicles'} Available
              </h2>
            </div>
            
            {/* Sort */}
            <div className="flex items-center gap-4">
              <select className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none text-sm">
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Car Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCars.map((car) => (
              <div key={car.id} className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-all duration-300">
                {/* Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-black/70 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
                      {car.category}
                    </span>
                  </div>
                  
                  <div className="absolute top-4 right-4">
                    <div className="flex items-baseline bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                      <span className="text-xl font-bold text-white">${car.price}</span>
                      <span className="text-sm text-gray-300 ml-1">/day</span>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-4 sm:p-6">
                  {/* Car Info */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-white mb-1">{car.name}</h3>
                    <p className="text-gray-400 text-sm mb-3">{car.model}</p>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(car.rating)
                                ? 'text-yellow-500 fill-yellow-500'
                                : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-400 ml-1">{car.rating}</span>
                    </div>
                    
                    {/* Seats */}
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-white">{car.seats} Seats</span>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {car.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <div className="flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-medium text-sm">
                      <Calendar className="w-4 h-4" />
                      Reserve
                    </button>
                    <button className="px-4 py-3 border border-white/10 text-white rounded-lg hover:bg-white/5 transition-colors text-sm">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Car className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No vehicles found</h3>
            <p className="text-gray-400 mb-6">Try adjusting your search</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-6 py-3 text-white border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Contact our concierge team for custom requests or special vehicles.
            </p>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Contact Concierge
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}