
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { IoMdMail } from 'react-icons/io';
import { FiPhone } from 'react-icons/fi';
import { HiLocationMarker } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/as.jpg" 
                alt="SmartGear Logo" 
                className="h-10 mr-3"
              />
              <span className="text-2xl font-bold text-green-400">SmartGear</span>
            </div>
            <p className="text-gray-300 mb-4">
              Your one-stop destination for all tech needs. We provide quality products with exceptional customer service.
            </p>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-300 hover:text-green-400 transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-400">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-green-400 transition">Home</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-green-400 transition">Products</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-green-400 transition">About Us</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-green-400 transition">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-green-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-400">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link to="/faq" className="text-gray-300 hover:text-green-400 transition">FAQ</Link></li>
              <li><Link to="/shipping" className="text-gray-300 hover:text-green-400 transition">Shipping Policy</Link></li>
              <li><Link to="/returns" className="text-gray-300 hover:text-green-400 transition">Return Policy</Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-green-400 transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-300 hover:text-green-400 transition">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-green-400">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <HiLocationMarker className="mt-1 mr-2 text-green-400" />
                <span className="text-gray-300">123 Tech Street, Silicon Valley, CA 94000</span>
              </li>
              <li className="flex items-center">
                <IoMdMail className="mr-2 text-green-400" />
                <a href="mailto:info@smartgear.com" className="text-gray-300 hover:text-green-400 transition">info@smartgear.com</a>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-2 text-green-400" />
                <a href="tel:+18005551234" className="text-gray-300 hover:text-green-400 transition">(800) 555-1234</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="flex justify-center mb-6">
          <div className="flex space-x-4">
            <img src="/pay.webp" alt="Visa" className="h-8" />
          
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} SmartGear. All rights reserved.</p>
          <p className="mt-2 text-sm">Designed and developed with ❤️ by SmartGear Team</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;