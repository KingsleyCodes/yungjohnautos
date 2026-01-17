'use client';

import { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  CheckCircle,
  XCircle
} from 'lucide-react';

const contactMethods = [
  {
    id: 1,
    title: "Phone Support",
    description: "24/7 customer support",
    icon: Phone,
    details: "+1 (234) 567-8900",
    color: "#3B82F6",
    action: "tel:+12345678900"
  },
  {
    id: 2,
    title: "Email",
    description: "Quick response within 2 hours",
    icon: Mail,
    details: "hello@drivex.com",
    color: "#10B981",
    action: "mailto:hello@drivex.com"
  },
  {
    id: 3,
    title: "Office",
    description: "Visit our headquarters",
    icon: MapPin,
    details: "123 Premium Ave, Suite 100",
    color: "#8B5CF6",
    action: "#"
  },
  {
    id: 4,
    title: "Hours",
    description: "Available for you",
    icon: Clock,
    details: "24/7 - 365 days",
    color: "#EF4444",
    action: "#"
  }
];

const faqs = [
  {
    question: "What documents do I need to rent a car?",
    answer: "You'll need a valid driver's license, credit card, and proof of insurance (if not using ours)."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Free cancellation up to 24 hours before your reservation. Full refund guaranteed."
  },
  {
    question: "Do you offer airport pickup/delivery?",
    answer: "Yes! We offer airport delivery and pickup at all major airports. Additional fees may apply."
  },
  {
    question: "What happens if I return the car late?",
    answer: "We offer a 1-hour grace period. After that, additional charges apply at our hourly rate."
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      {/* Hero Section */}
      <div className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <MessageSquare className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-white">GET IN TOUCH</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              We're Here to <span className="text-blue-500">Help</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Have questions? Our team is ready to assist you 24/7.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            return (
              <a
                key={method.id}
                href={method.action}
                className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  <div 
                    className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${method.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: method.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{method.title}</h3>
                  <p className="text-sm text-gray-400 mb-2">{method.description}</p>
                  <div className="text-white font-medium">{method.details}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Send us a Message</h2>
            
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-green-400">Message sent successfully! We'll get back to you soon.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="+1 (234) 567-8900"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="booking">Booking Inquiry</option>
                    <option value="support">Customer Support</option>
                    <option value="partnership">Business Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell us how we can help..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              ))}
            </div>

            {/* Map/Office Info */}
            <div className="mt-12 bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Our Headquarters</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-500 mt-1" />
                  <div>
                    <div className="text-white font-medium">123 Premium Avenue</div>
                    <div className="text-gray-400">Suite 100, Luxury District</div>
                    <div className="text-gray-400">New York, NY 10001</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-500 mt-1" />
                  <div>
                    <div className="text-white font-medium">24/7 Operations</div>
                    <div className="text-gray-400">Open every day of the year</div>
                    <div className="text-gray-400">Emergency support always available</div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-6 h-48 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center border border-white/10">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-2" />
                  <div className="text-white">Interactive Map</div>
                  <div className="text-sm text-gray-400">Location details</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Response Time Promise */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 rounded-2xl p-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            We Promise to Respond Within 2 Hours
          </h3>
          <p className="text-gray-300 mb-6">
            Our customer support team is dedicated to providing quick and helpful responses.
          </p>
          <a 
            href="tel:+12345678900" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            <Phone className="w-5 h-5" />
            Call Now: +1 (234) 567-8900
          </a>
        </div>
      </div>
    </div>
  );
}