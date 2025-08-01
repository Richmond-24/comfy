
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BsArrowLeft, BsCart, BsStarFill } from 'react-icons/bs';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Mock product data with 6 total products
  const products = [
    {
      id: '1',
      name: 'iPhone 14 Pro',
      price: 999,
      description: 'The iPhone 14 Pro features a stunning Super Retina XDR display with ProMotion, A15 Bionic chip, and pro camera system.',
      image: 'https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      specs: [
        '6.1-inch Super Retina XDR display',
        'A15 Bionic chip',
        'Pro camera system (Telephoto, Wide, Ultra Wide)',
        '5G capable',
        '128GB storage'
      ],
      rating: 4.8
    },
    {
      id: '2',
      name: 'Samsung Galaxy S23 Ultra',
      price: 1199,
      description: 'The Samsung Galaxy S23 Ultra features a massive 6.8-inch display, 200MP camera, and S Pen support.',
      image: 'https://images.unsplash.com/photo-1676046187025-89d9c92b1933?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      specs: [
        '6.8-inch Dynamic AMOLED 2X',
        'Snapdragon 8 Gen 2',
        '200MP main camera',
        'S Pen support',
        '5000mAh battery'
      ],
      rating: 4.7
    },
    {
      id: '3',
      name: 'MacBook Pro 16" M2 Max',
      price: 2499,
      description: 'The MacBook Pro 16" with M2 Max chip delivers extreme performance for professionals.',
      image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      specs: [
        '16.2-inch Liquid Retina XDR',
        'M2 Max chip (12-core CPU, 38-core GPU)',
        '32GB unified memory',
        '1TB SSD storage',
        'Up to 22 hours battery life'
      ],
      rating: 4.9
    },
    {
      id: '4',
      name: 'Dell XPS 15',
      price: 1799,
      description: 'The Dell XPS 15 combines stunning design with powerful performance in a compact form factor.',
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80',
      specs: [
        '15.6-inch 4K UHD+ display',
        '12th Gen Intel Core i7',
        'NVIDIA GeForce RTX 3050 Ti',
        '16GB DDR5 RAM',
        '1TB SSD storage'
      ],
      rating: 4.6
    },
    {
      id: '5',
      name: 'Sony WH-1000XM5',
      price: 399,
      description: 'Industry-leading noise canceling headphones with premium sound quality and smart features.',
      image: 'https://images.unsplash.com/photo-1651057016423-1a0bd0a6a8e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      specs: [
        'Industry-leading noise cancellation',
        '30-hour battery life',
        'Touch controls',
        'Multipoint connection',
        'Built-in Alexa'
      ],
      rating: 4.8
    },
    {
      id: '6',
      name: 'Apple Watch Ultra',
      price: 799,
      description: 'The most rugged and capable Apple Watch, designed for athletes and adventurers.',
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1489&q=80',
      specs: [
        '49mm titanium case',
        'Retina always-on display',
        'Dual-frequency GPS',
        'Water resistant to 100m',
        '36-hour battery life'
      ],
      rating: 4.7
    }
  ];

  const handleAddToCart = () => {
    // In a real app, you would add to cart state/context/API here
    // For now, we'll just redirect to cart page with the product ID
    navigate(`/cart?added=${id}&qty=${quantity}`);
  };

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      const foundProduct = products.find(p => p.id === id);
      setProduct(foundProduct);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto py-8 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mx-auto mb-4"></div>
          <div className="h-96 bg-gray-200 rounded w-full mb-4"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          Return to home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link 
          to="/"
          className="flex items-center text-blue-600 mb-6 hover:underline"
        >
          <BsArrowLeft className="mr-2" /> Back to products
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-6">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-auto max-h-96 object-contain"
              />
            </div>
            <div className="p-6 md:w-1/2">
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <BsStarFill 
                      key={i} 
                      className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} 
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">{product.rating}/5.0</span>
              </div>
              <div className="text-2xl font-semibold text-blue-600 mb-6">${product.price}</div>
              
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Description</h2>
                <p className="text-gray-700">{product.description}</p>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-2">Specifications</h2>
                <ul className="list-disc pl-5 space-y-1">
                  {product.specs.map((spec, index) => (
                    <li key={index} className="text-gray-700">{spec}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="font-medium">Quantity:</span>
                  <div className="flex items-center border rounded-lg overflow-hidden">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
                    >
                      -
                    </button>
                    <span className="px-4 py-1">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center"
                >
                  <BsCart className="mr-2" /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;