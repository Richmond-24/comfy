
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiChevronLeft, FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { BsStarFill, BsCheckCircleFill, BsArrowLeft } from 'react-icons/bs';

const Cart = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [recentlyAdded, setRecentlyAdded] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Sample product data (would normally come from API/context)
  const products = [
    {
      id: '1',
      name: 'iPhone 14 Pro',
      price: 999,
      image: 'https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      rating: 4.8,
      inStock: true
    },
    {
      id: '2',
      name: 'Samsung Galaxy S23 Ultra',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1676046187025-89d9c92b1933?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      rating: 4.7,
      inStock: true
    },
    // Add other products...
  ];

  useEffect(() => {
    // Check for recently added item from URL params
    const params = new URLSearchParams(location.search);
    const productId = params.get('added');
    const quantity = parseInt(params.get('qty')) || 1;

    if (productId) {
      const product = products.find(p => p.id === productId);
      if (product) {
        addToCart(product, quantity);
        // Clear the URL params
        navigate('/cart', { replace: true });
      }
    }
  }, [location.search]);

  const addToCart = (product, quantity) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
      ));
    } else {
      const newItem = {
        ...product,
        quantity: quantity,
        selected: true
      };
      setCartItems([...cartItems, newItem]);
    }
    
    setRecentlyAdded({ ...product, quantity });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
    if (recentlyAdded?.id === id) {
      setRecentlyAdded(null);
    }
  };

  const updateQuantity = (id, newQuantity) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
    ));
  };

  const toggleSelectItem = (id) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.selected ? item.price * item.quantity : 0),
    0
  );

  const selectedCount = cartItems.filter(item => item.selected).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Success Notification (Jumia-style) */}
      {showSuccess && (
        <div className="fixed top-20 right-4 bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg shadow-lg z-50 flex items-center animate-fade-in">
          <BsCheckCircleFill className="mr-2" />
          <span>
            {recentlyAdded?.quantity} {recentlyAdded?.quantity > 1 ? 'items' : 'item'} of {recentlyAdded?.name} added to cart!
          </span>
        </div>
      )}

      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-blue-600 mb-4 hover:underline"
      >
        <BsArrowLeft className="mr-1" /> Back
      </button>

      {/* Main Cart Container */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {/* Cart Header */}
        <div className="border-b pb-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">My Cart ({cartItems.length})</h1>
          {cartItems.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              {selectedCount} item{selectedCount !== 1 ? 's' : ''} selected
            </p>
          )}
        </div>

        {cartItems.length > 0 ? (
          <>
            {/* Cart Items */}
            <div className="divide-y">
              {cartItems.map(item => (
                <div key={item.id} className="py-4 flex flex-col md:flex-row items-start">
                  {/* Selection Checkbox */}
                  <div className="flex items-start mb-4 md:mb-0 md:mr-4">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() => toggleSelectItem(item.id)}
                      className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                  </div>
                  
                  {/* Product Image */}
                  <Link 
                    to={`/product/${item.id}`} 
                    className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden mr-4 flex-shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>
                  
                  {/* Product Info */}
                  <div className="flex-grow mr-4">
                    <Link to={`/product/${item.id}`} className="font-medium text-gray-800 hover:text-blue-600">
                      {item.name}
                    </Link>
                    <div className="flex items-center mt-1">
                      <div className="flex text-yellow-400 mr-2">
                        {[...Array(5)].map((_, i) => (
                          <BsStarFill 
                            key={i} 
                            className={i < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'} 
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{item.rating}</span>
                    </div>
                    <p className="text-lg font-semibold text-gray-900 mt-2">
                      ${item.price.toFixed(2)}
                    </p>
                    {!item.inStock && (
                      <p className="text-red-500 text-sm mt-1">Out of stock</p>
                    )}
                  </div>
                  
                  {/* Quantity Controls */}
                  <div className="flex items-center mt-4 md:mt-0 w-full md:w-auto justify-between md:justify-start">
                    <div className="flex items-center border rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600"
                        disabled={item.quantity <= 1}
                      >
                        <FiMinus />
                      </button>
                      <span className="px-4 py-1 w-12 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600"
                      >
                        <FiPlus />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-4 text-red-600 hover:text-red-800 flex items-center"
                    >
                      <FiTrash2 className="mr-1" /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="border-t pt-6 mt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Subtotal ({selectedCount} items):</span>
                <span className="text-lg font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                Shipping and taxes calculated at checkout
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/home"
                  className="flex-1 bg-white border border-gray-300 text-gray-800 font-medium py-3 px-6 rounded-md text-center hover:bg-gray-50 transition"
                >
                  Continue Shopping
                </Link>
                <button
                  onClick={() => navigate('/checkout')}
                  className={`flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-md transition ${
                    selectedCount === 0 ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  disabled={selectedCount === 0}
                >
                  Proceed to Checkout (${subtotal.toFixed(2)})
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Empty Cart State */
          <div className="flex flex-col items-center justify-center py-12">
            <div className="bg-gray-100 p-6 rounded-full mb-6">
              <FiShoppingCart className="text-gray-400 text-4xl" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">You have no items in your shopping cart.</p>
            <Link
              to="/home"
              className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-8 rounded-md transition"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>

      {/* Delivery Message */}
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-6 flex items-start">
        <div className="bg-blue-100 p-2 rounded-full mr-3">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <div>
          <p className="font-semibold text-blue-800">Free delivery available</p>
          <p className="text-sm text-blue-600 mt-1">
            Get free delivery for orders above $1000 or enjoy our express delivery options
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;