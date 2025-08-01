// src/components/PaystackButton.jsx
import React from 'react';
import { PaystackButton } from 'react-paystack';

const PaystackPay = ({ email, amount, name, phone, onSuccess }) => {
  const publicKey = 'pk_test_xxxxx'; // Replace with your public key

  const componentProps = {
    email,
    amount: amount * 100, // Convert to kobo/pesewas
    currency: 'GHS', // or 'NGN', etc.
    metadata: {
      name,
      phone,
    },
    publicKey,
    text: 'Pay Now',
    onSuccess: (reference) => {
      console.log('Payment Success:', reference);
      onSuccess(reference); // Send to backend for verification
    },
    onClose: () => alert('Transaction was not completed.'),
  };

  return <PaystackButton {...componentProps} />;
};

export default PaystackPay;
