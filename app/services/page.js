'use client';

import { 
  Wrench, 
  Shield, 
  Clock, 
  Star, 
  Zap, 
  Car, 
  ChevronRight,
  Phone,
  CheckCircle
} from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Premium Maintenance",
    description: "All vehicles undergo 150-point inspection and premium detailing before every rental.",
    icon: Wrench,
    features: ["Full Service Check", "Premium Detailing", "Safety Inspection", "Quality Assurance"],
    color: "#3B82F6"
  },
  {
    id: 2,
    title: "Insurance Coverage",
    description: "Comprehensive insurance included with every booking. No hidden fees or surprises.",
    icon: Shield,
    features: ["Full Coverage", "Zero Deductible", "24/7 Claims", "Roadside Assistance"],
    color: "#10B981"
  },
  {
    id: 3,
    title: "Concierge Service",
    description: "Personal concierge to handle all your needs from booking to return.",
    icon: Star,
    features: ["Personal Assistant", "Flexible Scheduling", "VIP Treatment", "Custom Requests"],
    color: "#8B5CF6"
  },
  {
    id: 4,
    title: "Express Delivery",
    description: "Get your vehicle delivered to your doorstep within 60 minutes in metropolitan areas.",
    icon: Zap,
    features: ["60-min Delivery", "Contactless Handover", "Airport Delivery", "Hotel Delivery"],
    color: "#EF4444"
  },
  {
    id: 5,
    title: "Flexible Rentals",
    description: "Rent by the hour, day, week, or month. Cancel anytime with our flexible plans.",
    icon: Clock,
    features: ["Hourly Rentals", "Monthly Plans", "Free Cancellation", "No Commitment"],
    color: "#F59E0B"
  },
  {
    id: 6,
    title: "Tech Integration",
    description: "Digital key access, real-time tracking, and app control for seamless experience.",
    icon: Car,
    features: ["Digital Keys", "App Control", "Real-time Tracking", "Remote Lock/Unlock"],
    color: "#EC4899"
  }
];

const testimonials = [
  {
    id: 1,
    name: "Michael Rodriguez",
    role: "Business Executive",
    text: "The concierge service saved me hours of hassle during my business trip. Perfect service!",
    rating: 5
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Travel Blogger",
    text: "Express delivery to my hotel was a game-changer. So convenient and professional.",
    rating: 5
  },
  {
    id: 3,
    name: "David Chen",
    role: "Tech Entrepreneur",
    text: "The digital key system is brilliant. Made pickup and return completely seamless.",
    rating: 5
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      {/* Hero Section */}
      <div className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Star className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-white">PREMIUM SERVICES</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Beyond <span className="text-blue-500">Just</span> Rental
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Experience premium services designed around your comfort and convenience.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {[
                { value: "24/7", label: "Support" },
                { value: "100%", label: "Satisfaction" },
                { value: "60min", label: "Delivery" },
                { value: "0", label: "Hidden Fees" }
              ].map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our <span className="text-blue-500">Services</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Every service is designed with one goal: to make your experience exceptional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.id} className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300">
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4" style={{ backgroundColor: `${service.color}20` }}>
                    <Icon className="w-6 h-6" style={{ color: service.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" style={{ color: service.color }} />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button className="w-full py-3 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors">
                  Learn More
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Client <span className="text-blue-500">Testimonials</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            See what our clients say about our premium services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6">"{testimonial.text}"</p>
              <div>
                <div className="text-white font-semibold">{testimonial.name}</div>
                <div className="text-sm text-gray-400">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Experience Premium Service?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Book your premium vehicle today and experience our award-winning services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              <Phone className="w-5 h-5" />
              Call Now: +1 (234) 567-890
            </button>
            <button className="flex items-center justify-center gap-2 px-8 py-4 border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors">
              Book Online
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}