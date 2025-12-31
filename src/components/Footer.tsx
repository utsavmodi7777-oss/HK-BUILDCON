import React from 'react';
import { Facebook, Twitter, Linkedin, Phone, Mail, MapPin, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Pages Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-orange-400 text-lg font-semibold mb-4 sm:mb-6">Pages</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#home" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                  Construction Services
                </a>
              </li>
              <li>
                <a href="#interior" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                  Interior Design
                </a>
              </li>
              <li>
                <a href="#ai-consultant" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                  AI Design Consultant
                </a>
              </li>
              <li>
                <a href="#locations" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                  Our Locations
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us Section */}
          <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
            <h3 className="text-orange-400 text-lg font-semibold mb-4 sm:mb-6">Contact Us</h3>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <h4 className="text-white font-medium mb-2 text-sm sm:text-base">Office Address</h4>
                <p className="text-gray-300 font-semibold text-sm sm:text-base">H&K BUILDCON Private Limited</p>
                <div className="flex items-start space-x-2 mt-2 justify-center sm:justify-start">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-300 text-sm sm:text-base">
                    Professional Construction & Design Services<br />
                    Residential, Commercial & Hospitality Projects<br />
                    India
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 justify-center sm:justify-start">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-orange-400" />
                <span className="text-gray-300 text-sm sm:text-base">
                  <span className="font-medium">Phone:</span> +91 9898408110
                </span>
              </div>
              
              <div className="flex items-center space-x-2 justify-center sm:justify-start">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-orange-400" />
                <span className="text-gray-300 text-sm sm:text-base">
                  <span className="font-medium">Email:</span> utsavmodi027@gmail.com
                </span>
              </div>
            </div>
          </div>

          {/* Follow Us Section */}
          <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
            <h3 className="text-orange-400 text-lg font-semibold mb-4 sm:mb-6">Follow us</h3>
            <div className="flex space-x-3 sm:space-x-4 justify-center sm:justify-start">
              <a
                href="#"
                className="bg-blue-600 hover:bg-blue-700 p-2 sm:p-3 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a
                href="#"
                className="bg-blue-400 hover:bg-blue-500 p-2 sm:p-3 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a
                href="#"
                className="bg-blue-700 hover:bg-blue-800 p-2 sm:p-3 rounded-full transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a
                href="#"
                className="bg-pink-600 hover:bg-pink-700 p-2 sm:p-3 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-4 sm:pt-6 text-center">
          <p className="text-gray-400 text-xs sm:text-sm">
            © 2025 H&K BUILDCON. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};
