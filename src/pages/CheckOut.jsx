
// src/pages/CheckoutPage.jsx
import React from 'react';
import PaystackPay from '../components/PaymentButton';
import axios from 'axios';

const CheckoutPage = () => {
  const handlePaymentSuccess = async (reference) => {
    try {
      const res = await axios.post('http://localhost:5000/api/verify-payment', {
        reference,
      });
      alert('✅ Payment verified and order confirmed!');
    } catch (err) {
      console.error(err);
      alert('❌ Payment verification failed!');
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <p>Total: GHS 100</p>
      <PaystackPay
        email="customer@example.com"
        amount={100} // GHS 100
        name="John Doe"
        phone="0241234567"
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default CheckoutPage;
