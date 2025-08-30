import React from 'react';
import { Check, Shield, Award, Users, TrendingUp } from 'lucide-react';

const PhotographerPro = () => {
  const features = [
    { icon: Shield, text: 'Verified client screening process' },
    { icon: Award, text: 'Premium portfolio showcase' },
    { icon: Users, text: 'Direct client communication tools' },
    { icon: TrendingUp, text: 'Business growth analytics' }
  ];

  return (
    <section className="py-16 bg-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
            <div className="mb-4">
              <span className="text-rose-600 font-bold text-lg">WeddingLens</span>
              <span className="text-gray-900 font-bold text-lg">Pro</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              The <span className="text-rose-600">professional</span> solution<br />
              for wedding photographers
            </h2>
            <p className="text-gray-600 mb-6">
              Stop competing with $500 photographers. Connect with couples who understand the value of professional wedding photography.
            </p>
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <li key={index} className="flex items-center">
                    <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center mr-3">
                      <IconComponent className="w-4 h-4 text-rose-600" />
                    </div>
                    <span className="text-gray-700">{feature.text}</span>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gray-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors">
                Start Free Trial
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-md font-semibold hover:bg-gray-50 transition-colors">
                Learn More
              </button>
            </div>
          </div>
          <div className="lg:w-1/2">
            <img
              src="https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              alt="Professional wedding photographer at work"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhotographerPro;