import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialSection = () => {
  const testimonials = [
    {
      type: 'couple',
      name: 'Jessica & Mark',
      location: 'Portland, OR',
      text: "We found our dream photographer through WeddingLens. No more scrolling through endless Instagram feeds - just quality portfolios from verified professionals.",
      rating: 5,
      image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      type: 'photographer',
      name: 'Sarah Chen',
      location: 'Wedding Photographer',
      text: "Finally, a platform that connects me with couples who value quality photography. I've booked 15 weddings this year without posting a single Instagram story.",
      rating: 5,
      image: 'https://images.pexels.com/photos/1729931/pexels-photo-1729731.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      type: 'couple',
      name: 'David & Maria',
      location: 'Austin, TX',
      text: "The screening process meant we only heard from serious photographers. We found someone who perfectly matched our style and budget.",
      rating: 5,
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What our community says</h2>
          <p className="text-gray-600 text-lg">
            Real stories from couples and photographers who found their perfect match
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <div className="relative mb-6">
                <Quote className="w-8 h-8 text-rose-200 absolute -top-2 -left-2" />
                <p className="text-gray-700 italic pl-6">"{testimonial.text}"</p>
              </div>

              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                    testimonial.type === 'photographer' 
                      ? 'bg-rose-100 text-rose-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {testimonial.type === 'photographer' ? 'Photographer' : 'Couple'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;