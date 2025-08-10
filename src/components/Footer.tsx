import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <Sparkles className="w-8 h-8 text-purple-400 mr-2" />
              <span className="text-2xl font-bold">Asian Digital World</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              We're a passionate team of designers and developers creating digital experiences 
              that matter. Let's build something amazing together.
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map((social, index) => (
                <div key={index} className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors duration-300 cursor-pointer">
                  <span className="text-sm font-semibold">{social[0]}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-lg">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">Web Design</li>
              <li className="hover:text-white transition-colors cursor-pointer">Development</li>
              <li className="hover:text-white transition-colors cursor-pointer">E-commerce</li>
              <li className="hover:text-white transition-colors cursor-pointer">SEO</li>
              <li className="hover:text-white transition-colors cursor-pointer">Digital Marketing</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-white transition-colors cursor-pointer">Our Process</li>
              <li className="hover:text-white transition-colors cursor-pointer">Portfolio</li>
              <li className="hover:text-white transition-colors cursor-pointer">Blog</li>
              <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            © 2025 Asian Digital World. All rights reserved.
          </p>
          <p className="text-gray-400 flex items-center">
            Made with <Heart className="w-4 h-4 text-red-400 mx-2" /> for amazing clients
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;