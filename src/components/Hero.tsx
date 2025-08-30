import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const Hero = () => {
  const [location, setLocation] = useState('');
  const [style, setStyle] = useState('');

  const popularSearches = [
    'Romantic Style',
    'Outdoor Weddings',
    'Destination Photography',
    'Engagement Sessions',
    'Same-Day Editing'
  ];

  return (
    <section className="relative bg-gradient-to-r from-rose-900 to-pink-800 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")'
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-8">
            Find your perfect<br />
            wedding photographer
          </h1>
          
          <p className="text-xl mb-8 opacity-90">
            Connect with local photographers who understand your vision and budget
          </p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-lg p-2 mb-6">
            <div className="flex flex-col md:flex-row gap-2">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your city or zip code"
                  className="w-full pl-10 pr-4 py-3 text-gray-900 text-lg rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  placeholder="Photography style or service"
                  className="w-full px-4 py-3 text-gray-900 text-lg rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <button className="bg-rose-600 hover:bg-rose-700 px-8 py-3 rounded-md transition-colors">
                <Search className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-white text-sm">Popular:</span>
            {popularSearches.map((search, index) => (
              <button
                key={index}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-3 py-1 rounded-full text-sm transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;