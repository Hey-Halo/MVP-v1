import React from 'react';

const PortfolioShowcase = () => {
  const portfolioImages = [
    {
      image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'Sarah Chen',
      style: 'Romantic Outdoor'
    },
    {
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'Michael Rodriguez',
      style: 'Destination Wedding'
    },
    {
      image: 'https://images.pexels.com/photos/1729931/pexels-photo-1729931.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'Emma Thompson',
      style: 'Intimate Ceremony'
    },
    {
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'David Park',
      style: 'Modern City'
    },
    {
      image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'Lisa Johnson',
      style: 'Vintage Rustic'
    },
    {
      image: 'https://images.pexels.com/photos/1444424/pexels-photo-1444424.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'James Wilson',
      style: 'Luxury Wedding'
    },
    {
      image: 'https://images.pexels.com/photos/1024967/pexels-photo-1024967.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'Anna Martinez',
      style: 'Garden Party'
    },
    {
      image: 'https://images.pexels.com/photos/1444424/pexels-photo-1444424.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      photographer: 'Robert Kim',
      style: 'Beach Wedding'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Captured on WeddingLens</h2>
          <p className="text-gray-600 text-lg">
            Real weddings photographed by our talented community of professionals
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {portfolioImages.map((item, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
            >
              <img
                src={item.image}
                alt={`${item.style} by ${item.photographer}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-opacity duration-300 flex items-end">
                <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-semibold text-sm">{item.style}</p>
                  <p className="text-xs opacity-90">by {item.photographer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-rose-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-rose-700 transition-colors">
            View All Portfolios
          </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioShowcase;