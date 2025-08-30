import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Camera } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'For Couples',
      links: ['Find Photographers', 'Browse Portfolios', 'Wedding Planning Guide', 'Photography Styles', 'Pricing Guide', 'Reviews & Ratings', 'Local Photographers']
    },
    {
      title: 'For Photographers',
      links: ['Join WeddingLens', 'Photographer Resources', 'Business Tools', 'Portfolio Tips', 'Pricing Strategies', 'Client Communication', 'Success Stories']
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'Safety & Trust', 'Photographer Verification', 'Booking Protection', 'Dispute Resolution', 'Community Guidelines']
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Press', 'Blog', 'Privacy Policy', 'Terms of Service', 'Cookie Policy']
    }
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-gray-900 mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-gray-600 hover:text-rose-600 text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="flex items-center mr-8">
                <Camera className="w-8 h-8 text-rose-600 mr-2" />
                <div className="text-2xl font-bold text-gray-900">
                  WeddingLens<span className="text-rose-600">.</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm">© WeddingLens 2024. Connecting couples with their perfect photographer.</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex space-x-4">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-rose-600 cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-rose-600 cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-gray-400 hover:text-rose-600 cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-rose-600 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;