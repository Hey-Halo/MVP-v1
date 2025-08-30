import React from 'react';

const ServiceCategories = () => {
  const categories = [
    { name: 'Wedding Day', icon: '💒' },
    { name: 'Engagement', icon: '💍' },
    { name: 'Bridal Portraits', icon: '👰' },
    { name: 'Destination', icon: '✈️' },
    { name: 'Elopement', icon: '💕' },
    { name: 'Reception', icon: '🎉' },
    { name: 'Rehearsal', icon: '🎭' },
    { name: 'Albums', icon: '📸' }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Photography Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="text-center p-4 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-sm font-medium text-gray-700 group-hover:text-rose-600">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;