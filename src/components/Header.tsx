import React from 'react';
import { Search, Globe, User, Camera } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Camera className="w-8 h-8 text-rose-600 mr-2" />
            <div className="text-2xl font-bold text-gray-900">
              WeddingLens<span className="text-rose-600">.</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-rose-600 font-medium">For Photographers</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 font-medium">Browse Portfolios</a>
            <div className="flex items-center space-x-2 text-gray-700 hover:text-rose-600 cursor-pointer">
              <Globe className="w-4 h-4" />
              <span className="font-medium">Local</span>
            </div>
            <a href="#" className="text-gray-700 hover:text-rose-600 font-medium">Join as Photographer</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 font-medium">Sign in</a>
            <button className="bg-rose-600 text-white px-4 py-2 rounded-md hover:bg-rose-700 transition-colors font-medium">
              Get Started
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <User className="w-6 h-6 text-gray-700" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;