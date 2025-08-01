
import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { 
  BsSmartwatch, 
  BsHeadphones, 
  BsPhone, 
  BsLaptop, 
  BsTablet,
  BsHouseDoor,
  BsCart,
  BsShieldCheck,
  BsPerson,
  BsSearch,
  BsStarFill,
  BsArrowRight
} from 'react-icons/bs';
import { FiChevronRight, FiMenu, FiX, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Banner Slider Settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    fade: true
  };

  // Tech Gadget Categories
  const techCategories = [
    {
      id: 1,
      name: 'Smartphones',
      icon: <BsPhone className="text-3xl text-blue-500" />,
      count: 42
    },
    {
      id: 2,
      name: 'Laptops',
      icon: <BsLaptop className="text-3xl text-purple-500" />,
      count: 28
    },
    {
      id: 3,
      name: 'Smartwatches',
      icon: <BsSmartwatch className="text-3xl text-green-500" />,
      count: 15
    },
    {
      id: 4,
      name: 'Headphones',
      icon: <BsHeadphones className="text-3xl text-red-500" />,
      count: 36
    },
    {
      id: 5,
      name: 'Tablets',
      icon: <BsTablet className="text-3xl text-yellow-500" />,
      count: 19
    }
  ];

  // Featured Products
  const featuredProducts = [
    {
      id: 1,
      name: 'iPhone 14 Pro',
      price: 999,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Smartphones'
    },
    {
      id: 2,
      name: 'MacBook Pro M2',
      price: 1999,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Laptops'
    },
    {
      id: 3,
      name: 'AirPods Pro 2',
      price: 249,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Headphones'
    },
    {
      id: 4,
      name: 'Apple Watch Ultra',
      price: 799,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1489&q=80',
      category: 'Smartwatches'
    },
    {
      id: 5,
      name: 'iPad Pro M1',
      price: 1099,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Tablets'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const mobileNavItems = [
    { name: 'Home', icon: <BsHouseDoor />, path: '/' },
    { name: 'Shop', icon: <FiShoppingBag />, path: '/shop' },
    { name: 'Cart', icon: <BsCart />, path: '/cart' },
    { name: 'Account', icon: <BsPerson />, path: '/account' }
  ];

  return (
    <div className="relative">
      {/* Top Navigation Bar */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-gray-700"
          >
            <FiMenu className="text-xl" />
          </button>
          
          <Link to="/" className="text-xl font-bold text-blue-600">TechHub</Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link to="/shop" className="text-gray-700 hover:text-blue-600">Shop</Link>
            <Link to="/deals" className="text-gray-700 hover:text-blue-600">Deals</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600">About</Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search products..."
                className="pl-4 pr-10 py-2 border rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-2 text-gray-500">
                <BsSearch />
              </button>
            </form>
            <Link to="/cart" className="relative">
              <BsCart className="text-xl text-gray-700" />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-50 pt-16 px-4">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-4 right-4 text-gray-700"
          >
            <FiX className="text-xl" />
          </button>
          
          <form onSubmit={handleSearch} className="relative mb-6">
            <input
              type="text"
              placeholder="Search products..."
              className="pl-4 pr-10 py-2 border rounded-full text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="absolute right-3 top-2 text-gray-500">
              <BsSearch />
            </button>
          </form>
          
          <div className="flex flex-col space-y-6 py-6">
            {mobileNavItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-4 py-3 border-b border-gray-100"
              >
                <span className="text-xl text-gray-600">{item.icon}</span>
                <span className="text-lg font-medium">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <section className="bg-gray-50 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Tech Categories Sidebar */}
            <div className="w-full lg:w-1/5 bg-white rounded-lg shadow-sm p-4 h-fit">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <span className="bg-blue-100 text-blue-600 p-2 rounded-full mr-2">
                  <BsLaptop />
                </span>
                Tech Categories
              </h3>
              <ul className="space-y-2">
                {techCategories.map((category) => (
                  <li key={category.id}>
                    <Link 
                      to={`/tech/${category.name.toLowerCase()}`}
                      className="w-full flex items-center justify-between p-3 hover:bg-blue-50 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center">
                        <span className="mr-3">{category.icon}</span>
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-2">{category.count}</span>
                        <FiChevronRight className="text-gray-400 group-hover:text-blue-500" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              
              <div className="mt-6 bg-blue-50 p-4 rounded-lg">
                <h4 className="font-bold mb-2">Special Offer</h4>
                <p className="text-sm text-gray-600 mb-3">Get 15% off on your first order!</p>
                <Link to="/deals" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium block text-center">
                  Claim Offer
                </Link>
              </div>
            </div>

            {/* Hero Slider */}
            <div className="w-full lg:w-4/5 rounded-lg overflow-hidden">
              <Slider {...sliderSettings}>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1526&q=80" 
                    alt="Tech Gadgets Sale" 
                    className="w-full h-64 md:h-96 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <div className="max-w-md">
                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        Summer Tech Sale
                      </h2>
                      <p className="text-white/90 mb-4">
                        Up to 40% off on all smartphones and accessories. Limited time offer!
                      </p>
                      <Link 
                        to="/tech/smartphones"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition flex items-center justify-center w-fit"
                      >
                        Shop Now <BsArrowRight className="ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                    alt="Smart Home Devices" 
                    className="w-full h-64 md:h-96 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <div className="max-w-md">
                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        New Arrivals
                      </h2>
                      <p className="text-white/90 mb-4">
                        Discover the latest tech gadgets for your smart home
                      </p>
                      <Link 
                        to="/signin"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition flex items-center justify-center w-fit"
                      >
                        Explore <BsArrowRight className="ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                    alt="Laptop Collection" 
                    className="w-full h-64 md:h-96 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <div className="max-w-md">
                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        Premium Laptops
                      </h2>
                      <p className="text-white/90 mb-4">
                        High-performance laptops for work and play
                      </p>
                      <Link 
                        to="/tech/laptops"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition flex items-center justify-center w-fit"
                      >
                        View Collection <BsArrowRight className="ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <Link 
              to="/sign"
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              View All <FiChevronRight className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {featuredProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="p-4">
                  <Link to={`/product/${product.id}`} className="relative group block">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-48 object-contain mb-4"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="bg-white text-blue-600 px-4 py-2 rounded-full font-medium">
                        Quick View
                      </span>
                    </div>
                  </Link>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{product.name}</h3>
                    <div className="text-blue-600 font-bold">${product.price}</div>
                  </div>
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400 mr-2">
                      <BsStarFill />
                      <BsStarFill />
                      <BsStarFill />
                      <BsStarFill />
                      <BsStarFill className="text-gray-300" />
                    </div>
                    <span className="text-sm text-gray-500">{product.rating}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Link 
                      to={`/product/${product.id}`}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded-lg text-sm text-center block"
                    >
                      View
                    </Link>
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-40">
        <div className="flex justify-around py-3">
          {mobileNavItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="flex flex-col items-center justify-center"
            >
              <span className={`text-xl ${window.location.pathname === item.path ? 'text-blue-600' : 'text-gray-600'}`}>
                {item.icon}
              </span>
              <span className={`text-xs mt-1 ${window.location.pathname === item.path ? 'text-blue-600 font-medium' : 'text-gray-600'}`}>
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;