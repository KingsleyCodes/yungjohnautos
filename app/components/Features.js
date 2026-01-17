import { Shield, Clock, MapPin, Headphones } from 'lucide-react';

const features = [
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Fully Insured",
    description: "Comprehensive insurance coverage for all rentals"
  },
  {
    icon: <Clock className="w-12 h-12" />,
    title: "24/7 Support",
    description: "Round-the-clock customer service and roadside assistance"
  },
  {
    icon: <MapPin className="w-12 h-12" />,
    title: "Multiple Locations",
    description: "Pick up and drop off at various convenient locations"
  },
  {
    icon: <Headphones className="w-12 h-12" />,
    title: "Premium Service",
    description: "Personalized concierge service for all customers"
  }
];

export default function Features() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-blue-600">DriveX</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience premium car rental with unmatched service and quality
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg card-hover text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 text-blue-600 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}