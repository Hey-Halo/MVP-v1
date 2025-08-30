import React from 'react';
import { Check } from 'lucide-react';

const FiverrPro = () => {
  const features = [
    'Dedicated hiring experts',
    'Satisfaction guarantee',
    'Advanced project management tools',
    'Flexible hiring models'
  ];

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
            <div className="mb-4">
              <span className="text-green-600 font-bold text-lg">fiverr</span>
              <span className="text-gray-900 font-bold text-lg">pro</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              The <span className="text-green-600">premium</span> freelance<br />
              solution for businesses
            </h2>
            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="bg-gray-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors">
              Try Now
            </button>
          </div>
          <div className="lg:w-1/2">
            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              alt="Professional team meeting"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FiverrPro;