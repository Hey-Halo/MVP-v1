import React from 'react';
import { Star } from 'lucide-react';

const PopularServices = () => {
  const photographers = [
    {
      name: 'Sarah Chen',
      specialty: 'Romantic Outdoor Weddings',
      image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 4.9,
      reviews: 127,
      startingPrice: '$2,500',
      location: 'San Francisco, CA',
      badge: 'TOP RATED'
    },
    {
      name: 'Michael Rodriguez',
      specialty: 'Destination Wedding Expert',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 5.0,
      reviews: 89,
      startingPrice: '$3,200',
      location: 'Miami, FL',
      badge: 'VERIFIED PRO'
    },
    {
      name: 'Emma Thompson',
      specialty: 'Intimate Elopements',
      image: 'https://images.pexels.com/photos/1729931/pexels-photo-1729931.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 4.8,
      reviews: 156,
      startingPrice: '$1,800',
      location: 'Portland, OR',
      badge: 'RISING TALENT'
    },
    {
      name: 'David Park',
      specialty: 'Modern City Weddings',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 4.9,
      reviews: 203,
      startingPrice: '$2,800',
      location: 'New York, NY',
      badge: 'TOP RATED'
    },
    {
      name: 'Lisa Johnson',
      specialty: 'Vintage & Rustic Style',
      image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 4.7,
      reviews: 94,
      startingPrice: '$2,200',
      location: 'Austin, TX',
      badge: 'VERIFIED PRO'
    },
    {
      name: 'James Wilson',
      specialty: 'Luxury Wedding Photography',
      image: 'https://images.pexels.com/photos/1444424/pexels-photo-1444424.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      rating: 5.0,
      reviews: 67,
      startingPrice: '$4,500',
      location: 'Beverly Hills, CA',
      badge: 'LUXURY'
    }
  ];

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'TOP RATED': return 'bg-green-500 text-white';
      case 'VERIFIED PRO': return 'bg-blue-500 text-white';
      case 'RISING TALENT': return 'bg-purple-500 text-white';
      case 'LUXURY': return 'bg-yellow-500 text-black';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Wedding Photographers</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photographers.map((photographer, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="relative">
                <img
                  src={photographer.image}
                  alt={photographer.specialty}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 text-xs font-bold rounded ${getBadgeColor(photographer.badge)}`}>
                    {photographer.badge}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{photographer.name}</h3>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{photographer.rating}</span>
                    <span className="text-sm text-gray-400 ml-1">({photographer.reviews})</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{photographer.specialty}</p>
                <p className="text-xs text-gray-500 mb-3">{photographer.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">Starting at {photographer.startingPrice}</span>
                  <button className="bg-rose-600 text-white px-4 py-2 rounded-md text-sm hover:bg-rose-700 transition-colors">
                    View Portfolio
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularServices;