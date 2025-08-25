import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/95 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="col-span-1 md:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-silver rounded-sm flex items-center justify-center">
                <span className="text-black font-bold text-lg">A</span>
              </div>
              <span className="text-silver font-bold text-xl">
                Advanced Products
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your ultimate destination for advanced technology reviews, buying guides, 
              and digital innovation insights.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-silver transition-colors duration-300"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-silver transition-colors duration-300"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-silver transition-colors duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-silver transition-colors duration-300"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-silver font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="/blogs?category=Mobiles" className="text-gray-400 hover:text-silver transition-colors">Mobiles</a></li>
              <li><a href="/blogs?category=Laptops" className="text-gray-400 hover:text-silver transition-colors">Laptops</a></li>
              <li><a href="/blogs?category=Tablets" className="text-gray-400 hover:text-silver transition-colors">Tablets</a></li>
              <li><a href="/blogs?category=Accessories" className="text-gray-400 hover:text-silver transition-colors">Accessories</a></li>
              <li><a href="/blogs?category=Smart Devices" className="text-gray-400 hover:text-silver transition-colors">Smart Devices</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-silver font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-400 hover:text-silver transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-silver transition-colors">Contact</a></li>
              <li><a href="/resources" className="text-gray-400 hover:text-silver transition-colors">Resources</a></li>
              <li><a href="#" className="text-gray-400 hover:text-silver transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-silver transition-colors">Terms of Service</a></li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 mt-8 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-gray-400">
            © 2024 Advanced Products. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;