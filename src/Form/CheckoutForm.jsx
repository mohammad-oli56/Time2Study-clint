import React, { useEffect, useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { BeatLoader } from "react-spinners";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const CheckoutForm = ({ fee, orderdata }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  const navigate = useNavigate()

  const { coustomer } = orderdata || {};

  // ✅ Fetch clientSecret when modal opens
  useEffect(() => {
    const getClientSecret = async () => {
      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_SERVER_URL}/creat-payment-intent`,
          {
            sessionId: orderdata.sessionId
          }
        );
        setClientSecret(data?.clientSecret);
        // console.log("🎯 Client Secret received:", data?.clientSecret);
      } catch (error) {
        console.error("❌ Error fetching client secret:", error);
      }
    };

    if (orderdata?.sessionId) getClientSecret();
  }, [orderdata]);

  const handleSubmit = async (event) => {
  event.preventDefault();

  if (!stripe || !elements) return;

  setProcessing(true);
  setCardError(null);

  const card = elements.getElement(CardElement);
  if (!card) {
    setProcessing(false);
    return;
  }

  // Step 1: Create payment method
  const { error, paymentMethod } = await stripe.createPaymentMethod({
    type: 'card',
    card,
    billing_details: {
      name: coustomer?.name || 'Unknown',
      email: coustomer?.email || 'no@email.com',
    },
  });

  if (error) {
    console.error("❌ Payment method error:", error);
    setCardError(error.message);
    setProcessing(false);
    return;
  }

  // Step 2: Confirm payment
  const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(
    clientSecret,
    { payment_method: paymentMethod.id }
  );

  if (confirmError) {
    console.error("❌ Payment confirmation error:", confirmError);
    setCardError(confirmError.message);
    setProcessing(false);
    return;
  }

  // Step 3: Save order only if payment succeeded
  if (paymentIntent?.status === 'succeeded') {
    try {
      const order = {
        ...orderdata,
        transactionId: paymentIntent.id,
        status: 'paid',
        price: paymentIntent.amount / 100, // Stripe returns in cents
        date: new Date(),
      };

      const { data } = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/order`,
        order
      );

      if (data?.insertedId) {
        toast.success("✅ Payment successful and order placed!");
        navigate('/dashboard/mybookings');
      } else if (data?.message === 'Order already exists') {
        toast.warning("⚠️ You've already booked this session.");
      } else {
        toast.error("❌ Order failed to save.");
      }
    } catch (error) {
      console.error("🔥 Error saving order:", error);
      toast.error("Something went wrong while saving the order.");
    }
  }

  setProcessing(false);
};


  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
      <CardElement
        options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4',
              },
            },
            invalid: {
              color: '#9e2146',
            },
          },
        }}
      />

      {cardError && <p className="text-red-600 my-3">{cardError}</p>}

      <button
        type="submit"
        disabled={!stripe || !clientSecret || processing}
        className="btn bg-blue-600 hover:bg-blue-700 text-white w-full"
      >
        {processing ? <BeatLoader size={10} color="white" /> : `Pay ৳${fee}`}
      </button>
    </form>
  );
};

export default CheckoutForm;
