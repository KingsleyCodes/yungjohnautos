'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Car, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('nav')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isActive = (path) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(path);
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/fleet', label: 'Fleet' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-black/80 backdrop-blur-md border-b border-white/10' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">DRIVE<span className="text-blue-500">X</span></span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors px-3 py-2 rounded-lg ${
                  isActive(link.href)
                    ? 'text-white bg-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button className="ml-4 flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Book Now
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Tablet Navigation (Simplified) */}
          <div className="hidden md:flex lg:hidden items-center space-x-4">
            <Link
              href="/fleet"
              className={`font-medium px-3 py-2 ${
                isActive('/fleet') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              Fleet
            </Link>
            <Link
              href="/services"
              className={`font-medium px-3 py-2 ${
                isActive('/services') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              Services
            </Link>
            <button className="px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-medium">
              Book
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white z-50"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <>
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden z-40" onClick={() => setIsOpen(false)} />
            
            {/* Mobile Menu Panel */}
            <div className="fixed inset-x-0 top-20 bg-black/95 backdrop-blur-xl border-t border-white/10 md:hidden z-40 animate-slideDown">
              <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`font-medium py-4 px-4 rounded-lg transition-colors border-b border-white/5 ${
                        isActive(link.href)
                          ? 'text-white bg-white/10'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  
                  <div className="pt-6 mt-2 border-t border-white/10">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg">
                      Book Now
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    
                    <div className="mt-4 text-center">
                      <div className="text-sm text-gray-400 mb-2">Need help? Call us</div>
                      <a href="tel:+1234567890" className="text-blue-500 font-semibold text-lg">
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}