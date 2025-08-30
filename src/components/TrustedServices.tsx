import React from 'react';
import { Star, Clock, Shield, Award, Users } from 'lucide-react';

const TrustedServices = () => {
  const stats = [
    { icon: Star, label: 'Average photographer rating', value: '4.9/5' },
    { icon: Clock, label: 'Weddings captured', value: '10,000+' },
    { icon: Shield, label: 'Verified photographers', value: '2,500+' },
    { icon: Award, label: 'Years of combined experience', value: '15,000+' },
    { icon: Users, label: 'Happy couples', value: '8,500+' }
  ];

  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Trusted by couples nationwide</h2>
          <p className="text-gray-300 text-lg">
            We're building a community where quality photography meets couples who value it
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <IconComponent className="w-8 h-8 text-rose-400" />
                </div>
                <div className="text-2xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-rose-600 to-pink-600 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to find your perfect photographer?</h3>
            <p className="text-lg mb-6 opacity-90">
              Browse portfolios, read reviews, and connect directly with photographers in your area
            </p>
            <button className="bg-white text-rose-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors">
              Start Your Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedServices;