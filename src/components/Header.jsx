
import React, { useState, useRef, useEffect } from 'react';
import { FiSearch, FiUser, FiShoppingCart, FiX, FiChevronDown, FiChevronRight } from 'react-icons/fi';
import { FaHome } from 'react-icons/fa';
import { GiHealthPotion, GiRunningShoe, GiLargeDress } from 'react-icons/gi';
import { BsSmartwatch } from 'react-icons/bs';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const menuRef = useRef();

  // Load cart count from localStorage on component mount
  useEffect(() => {
    const savedCartCount = localStorage.getItem('cartCount');
    if (savedCartCount) {
      setCartCount(parseInt(savedCartCount));
    }
  }, []);

  // Listen for custom events to update cart count
  useEffect(() => {
    const handleAddToCart = () => {
      const newCount = cartCount + 1;
      setCartCount(newCount);
      localStorage.setItem('cartCount', newCount);
    };

    const handleRemoveFromCart = () => {
      const newCount = Math.max(0, cartCount - 1);
      setCartCount(newCount);
      localStorage.setItem('cartCount', newCount);
    };

    window.addEventListener('addToCart', handleAddToCart);
    window.addEventListener('removeFromCart', handleRemoveFromCart);

    return () => {
      window.removeEventListener('addToCart', handleAddToCart);
      window.removeEventListener('removeFromCart', handleRemoveFromCart);
    };
  }, [cartCount]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const categories = [
    {
      name: 'Home & Living',
      icon: <FaHome className="mr-3 text-lg" />,
      subcategories: ['Furniture', 'Kitchen', 'Bedding', 'Decor']
    },
    {
      name: 'Fashion',
      icon: <GiLargeDress className="mr-3 text-lg" />,
      subcategories: ['Men', 'Women', 'Kids', 'Accessories']
    },
    {
      name: 'Electronics',
      icon: <BsSmartwatch className="mr-3 text-lg" />,
      subcategories: ['Phones', 'Laptops', 'TVs', 'Cameras']
    },
    {
      name: 'Health & Beauty',
      icon: <GiHealthPotion className="mr-3 text-lg" />,
      subcategories: ['Skincare', 'Haircare', 'Makeup', 'Fragrances']
    },
    {
      name: 'Sports',
      icon: <GiRunningShoe className="mr-3 text-lg" />,
      subcategories: ['Fitness', 'Outdoor', 'Team Sports', 'Cycling']
    }
  ];

  const toggleSubmenu = (index) => {
    setActiveSubmenu(activeSubmenu === index ? null : index);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Main Header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <button 
              className="md:hidden text-gray-700 focus:outline-none"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <div className="w-6 flex flex-col space-y-1.5">
                <span className="h-0.5 w-full bg-gray-700 rounded"></span>
                <span className="h-0.5 w-full bg-gray-700 rounded"></span>
                <span className="h-0.5 w-4/5 bg-gray-700 rounded"></span>
              </div>
            </button>
            <a href="/" className="flex items-center">
              <img 
                src="/as.jpg" 
                alt="SmartGear Logo" 
                className="h-12 w-auto mr-2"
              />
              <span className="text-2xl font-bold text-green-600">SmartGear</span>
            </a>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 mx-8">
            <div className="relative w-full max-w-2xl">
              <input
                type="text"
                placeholder="Search products, brands and categories..."
                className="w-full py-2 px-4 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button className="absolute right-0 top-0 h-full px-4 bg-green-600 text-white rounded-r-full hover:bg-green-700 transition">
                <FiSearch />
              </button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <FiSearch className="text-xl" />
            </button>
            <a href="/signup" className="hidden md:flex flex-col items-center text-xs hover:text-green-600 transition">
              <FiUser className="text-xl" />
              <span>Account</span>
            </a>
            <a href="/cart" className="flex flex-col items-center text-xs relative hover:text-green-600 transition">
              <FiShoppingCart className="text-xl" />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </a>
          </div>
        </div>

        {/* Mobile Search */}
        {searchOpen && (
          <div className="md:hidden mt-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full py-2 px-4 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <FiSearch className="absolute right-3 top-3 text-gray-400" />
            </div>
          </div>
        )}
      </div>

      {/* Rest of the component remains the same... */}
      {/* ... */}
    </header>
  );
};

export default Header;