import ModernHeroSlider from './components/ModernHeroSlider';
import CarGrid from './components/CarGrid';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import { Sparkles, ChevronRight } from 'lucide-react'; // Add this import

export default function Home() {
  return (
    <>
      <ModernHeroSlider />
      <CarGrid />
      <Features />
      <Testimonials />
      
      {/* Modern CTA Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 mb-8">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-medium">LIMITED TIME OFFER</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              READY TO DRIVE
            </span>
            <br />
            <span className="text-white">THE FUTURE?</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join thousands of satisfied customers experiencing premium car rental reimagined.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group relative px-10 py-5 font-bold text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105">
              <span className="relative z-10 flex items-center space-x-3">
                <span className="text-lg">BOOK YOUR DREAM CAR</span>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="group relative px-10 py-5 font-bold text-white rounded-full overflow-hidden border-2 border-white/30 hover:border-white transition-all duration-300">
              <span className="relative z-10">EXPLORE FLEET</span>
              <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />
            </button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/10">
            {[
              { value: "500+", label: "Premium Vehicles" },
              { value: "24/7", label: "Customer Support" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "50+", label: "Locations" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}