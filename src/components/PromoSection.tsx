import React from 'react';
import { Camera, Heart, Users } from 'lucide-react';

const PromoSection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-rose-600 to-pink-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-8 lg:mb-0">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Tired of the Instagram game?
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Focus on your craft while we connect you with couples who value quality photography
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex items-center">
                <Camera className="w-5 h-5 mr-2" />
                <span>No social media required</span>
              </div>
              <div className="flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                <span>Quality over quantity leads</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span>Local community focus</span>
              </div>
            </div>
            <button className="bg-white text-rose-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors">
              Join as Photographer
            </button>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="bg-white bg-opacity-20 p-8 rounded-lg backdrop-blur-sm">
              <div className="w-64 h-40 bg-gradient-to-br from-orange-400 to-pink-500 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Camera className="w-8 h-8 text-rose-600" />
                  </div>
                  <p className="text-sm font-medium">Your Portfolio Dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;