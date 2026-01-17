'use client';

import { 
  Target, 
  Users, 
  Award, 
  Globe, 
  Heart, 
  ChevronRight,
  Car,
  Clock,
  Shield
} from 'lucide-react';

const values = [
  {
    id: 1,
    title: "Excellence",
    description: "We never compromise on quality, from our vehicles to our service.",
    icon: Award,
    color: "#3B82F6"
  },
  {
    id: 2,
    title: "Innovation",
    description: "Constantly evolving to bring you the latest in automotive technology.",
    icon: Target,
    color: "#10B981"
  },
  {
    id: 3,
    title: "Integrity",
    description: "Honest pricing, transparent policies, and trustworthy service.",
    icon: Shield,
    color: "#8B5CF6"
  },
  {
    id: 4,
    title: "Community",
    description: "Supporting local communities and sustainable practices.",
    icon: Users,
    color: "#EF4444"
  }
];

const milestones = [
  { year: "2020", event: "DriveX Founded", description: "Started with 5 premium vehicles" },
  { year: "2021", event: "First Expansion", description: "Added 3 new locations" },
  { year: "2022", event: "Tech Innovation", description: "Launched digital key system" },
  { year: "2023", event: "Fleet Growth", description: "Expanded to 50+ premium vehicles" },
  { year: "2024", event: "Global Recognition", description: "Awarded Best Premium Service" }
];

const team = [
  { name: "Alex Morgan", role: "CEO & Founder", experience: "15+ years in automotive" },
  { name: "Sarah Johnson", role: "Operations Director", experience: "12+ years hospitality" },
  { name: "Michael Chen", role: "Tech Director", experience: "10+ years in tech" },
  { name: "Emma Williams", role: "Customer Experience", experience: "8+ years in luxury service" }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      {/* Hero Section */}
      <div className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="relative container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Heart className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-white">OUR STORY</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Redefining <span className="text-blue-500">Premium</span> Mobility
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Founded with a vision to transform car rental into a premium experience.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <Target className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-white">OUR MISSION</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            To deliver exceptional mobility experiences through innovation, quality, and unparalleled service.
          </h2>
          <p className="text-lg text-gray-300">
            We believe that every journey should be memorable, comfortable, and effortless. 
            That's why we've built DriveX - not just as a car rental service, but as a premium mobility partner.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our <span className="text-blue-500">Core Values</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            The principles that guide everything we do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.id} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 mx-auto" style={{ backgroundColor: `${value.color}20` }}>
                  <Icon className="w-8 h-8" style={{ color: value.color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Milestones */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our <span className="text-blue-500">Journey</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-white/10 hidden md:block" />
          
          <div className="space-y-8 md:space-y-12">
            {milestones.map((milestone, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}>
                {/* Year */}
                <div className="w-full md:w-1/2 text-center md:text-right mb-4 md:mb-0 px-4">
                  <div className="inline-block">
                    <div className="text-2xl font-bold text-white mb-1">{milestone.year}</div>
                    <div className="text-sm text-gray-400">Milestone</div>
                  </div>
                </div>

                {/* Dot */}
                <div className="relative w-4 h-4 rounded-full bg-blue-500 mx-4 z-10" />

                {/* Event */}
                <div className="w-full md:w-1/2 text-center md:text-left px-4">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{milestone.event}</h3>
                    <p className="text-gray-400">{milestone.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Leadership <span className="text-blue-500">Team</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Meet the experts driving our vision forward.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
              <div className="text-blue-500 font-medium mb-2">{member.role}</div>
              <p className="text-sm text-gray-400">{member.experience}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Join Thousands of Satisfied Customers
          </h3>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-semibold">
            Experience DriveX
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}