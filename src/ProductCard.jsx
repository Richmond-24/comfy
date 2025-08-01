
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

const ProductCard = ({ product = {} }) => {
  const navigate = useNavigate();

  // Default values for product properties
  const {
    id = '',
    name = 'Product Name',
    price = 0,
    rating = 0,
    image = 'https://via.placeholder.com/300',
    category = '',
    discount = 0
  } = product;

  const handleViewProduct = () => {
    if (id) navigate(`/product/${id}`);
  };

  // Format price as Ghana Cedis
  const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-GH', {
      style: 'currency',
      currency: 'GHS'
    }).format(amount);
  };

  const discountedPrice = price * (1 - discount/100);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full border border-gray-100 hover:border-blue-100">
      {/* Product Image with Badge */}
      <div className="relative">
        <div className="aspect-square bg-gray-50 overflow-hidden">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex-grow flex flex-col">
        <div className="mb-2">
          <span className="text-xs text-blue-600 font-medium">{category}</span>
          <h3 className="font-semibold text-gray-900 mb-1 text-sm line-clamp-2">{name}</h3>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">({rating.toFixed(1)})</span>
        </div>

        {/* Price */}
        <div className="mt-auto">
          {discount > 0 ? (
            <div className="flex items-center gap-2">
              <p className="font-bold text-gray-900 text-lg">{formatPrice(discountedPrice)}</p>
              <p className="text-xs text-gray-500 line-through">{formatPrice(price)}</p>
            </div>
          ) : (
            <p className="font-bold text-gray-900 text-lg">{formatPrice(price)}</p>
          )}
        </div>

        {/* Action Button */}
        <button 
          onClick={handleViewProduct}
          className="w-full mt-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          View Details
        </button>
      </div>
    </div>
  );
};



const ProductCardPage = () => {
  // Product data with prices in Ghana Cedis
  const products = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max with 256GB Storage',
      price: 9999.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1695048137560-1f6f6e8b3b3d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Smartphones',
      discount: 15
    },
    {
      id: 2,
      name: 'MacBook Pro 14" M2 Pro Chip 16GB RAM',
      price: 22999.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Laptops'
    },
    {
      id: 3,
      name: 'Apple Watch Series 8 GPS + Cellular',
      price: 4599.99,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80',
      category: 'Smartwatches',
      discount: 10
    },
    {
      id: 4,
      name: 'Sony WH-1000XM5 Wireless Noise Cancelling',
      price: 4599.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80',
      category: 'Headphones'
    },
    {
      id: 5,
      name: 'iPad Pro 12.9" M2 Chip 256GB Wi-Fi',
      price: 12599.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1592588351261-e06911d8e14d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Tablets',
      discount: 5
    },
    {
      id: 6,
      name: 'AirPods Pro (2nd Generation)',
      price: 2599.99,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Earbuds'
    },
    {
      id: 7,
      name: 'PlayStation 5 Digital Edition',
      price: 8999.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1527&q=80',
      category: 'Gaming',
      discount: 8
    },
    {
      id: 8,
      name: 'Samsung 65" QLED 4K Smart TV',
      price: 14999.99,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      category: 'Televisions'
    }
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Featured Products</h1>
          <p className="text-gray-600 mt-1">Discover our latest collection</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
            Filter
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
            Sort By
          </button>
        </div>
      </div>
      
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-10">
        <nav className="flex items-center gap-1">
          <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-50">
            &larr;
          </button>
          <button className="px-3 py-1 rounded bg-blue-600 text-white font-medium">
            1
          </button>
          <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-50">
            2
          </button>
          <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-50">
            3
          </button>
          <span className="px-2">...</span>
          <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-50">
            8
          </button>
          <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-50">
            &rarr;
          </button>
        </nav>
      </div>
    </div>
  );
};

export default ProductCard;