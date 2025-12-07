import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronUp, Mail, Phone, MapPin } from 'lucide-react';

// Import logos for trust badges
import digitalIndiaLogo from '../assets/digital-india-logo.png';
import makeInIndiaLogo from '../assets/make-in-india.png';
import ministryOfAgricultureLogo from '../assets/ministry-of-agriculture-logo.png';

const Footer = () => {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-gray-800 text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand Identity */}
          <div className="col-span-1">
            <h3 className="text-2xl font-bold text-green-400">VRIDDHI</h3>
            <p className="mt-2 text-sm text-gray-400">Smart Farming for Smarter Futures</p>
            <p className="mt-4 text-sm text-gray-300">
              Empowering farmers with AI-driven insights, better pricing, and smart crop management.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="col-span-1">
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-green-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-green-400 transition-colors">About Us</Link></li>
              <li><Link to="/dashboard" className="hover:text-green-400 transition-colors">Smart Dashboard</Link></li>
              <li><Link to="/contact" className="hover:text-green-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-span-1">
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-3 mt-1 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">New Delhi, India</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-4 h-4 mr-3 mt-1 text-green-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-green-400">+91 88106 30526</a>
              </li>
              <li className="flex items-start">
                <Mail className="w-4 h-4 mr-3 mt-1 text-green-400 flex-shrink-0" />
                <a href="mailto:support@vriddhi.in" className="text-gray-300 hover:text-green-400">support@vriddhi.in</a>
              </li>
            </ul>
          </div>

          {/* Trust Badges */}
          <div className="col-span-1">
            <h4 className="font-semibold text-lg mb-4">Aligned With</h4>
            <div className="flex flex-wrap items-center gap-4">
              <img src={digitalIndiaLogo} alt="Digital India" className="h-12 opacity-80 hover:opacity-100 transition-opacity" />
              <img src={makeInIndiaLogo} alt="Make in India" className="h-12 opacity-80 hover:opacity-100 transition-opacity" />
              <img src={ministryOfAgricultureLogo} alt="Ministry of Agriculture" className="h-12 opacity-80 hover:opacity-100 transition-opacity" />
            </div>
          </div>

        </div>

        {/* Copyright and Back to Top */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 order-2 sm:order-1 mt-4 sm:mt-0">
            © {new Date().getFullYear()} Vriddhi Smart Farming — All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop} 
            className="order-1 sm:order-2 flex items-center text-sm text-gray-300 hover:text-green-400 transition-colors"
          >
            Back to Top
            <ChevronUp className="w-5 h-5 ml-1" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
