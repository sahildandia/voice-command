import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useSpeechSynthesis from '../hooks/useSpeechSynthesis';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import api from '../services/api';

const PaymentConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { amount, receiver } = location.state || {};
  const { speak } = useSpeechSynthesis();
  const { transcript, listening, startRecognition } = useSpeechRecognition();
  const [razorpayKey, setRazorpayKey] = useState(null);

  useEffect(() => {
    const fetchKey = async () => {
      const { data } = await api.get('/payment/get-key');
      setRazorpayKey(data.key);
    };
    fetchKey();
  }, []);

  useEffect(() => {
    if (amount && receiver) {
      speak(`Do you confirm sending ${amount} rupees to ${receiver}? Say 'yes' to confirm or 'no' to cancel.`);
      startRecognition();
    }
  }, [amount, receiver, speak, startRecognition]);

  useEffect(() => {
    if (transcript.toLowerCase().includes('yes')) {
      handleConfirm();
    } else if (transcript.toLowerCase().includes('no')) {
      handleCancel();
    }
  }, [transcript]);

  const handleConfirm = async () => {
    if (!razorpayKey) {
      speak('Razorpay key not loaded yet. Please wait.');
      return;
    }
    speak('Processing your payment.');
    try {
      const order = await api.post('/payment/create-order', { amount, receiver });
      const options = {
        key: razorpayKey,
        amount: order.data.amount,
        currency: 'INR',
        name: 'Speak to Spend',
        description: `Payment to ${receiver}`,
        order_id: order.data.id,
        handler: async (response) => {
          await api.post('/payment/verify-payment', response);
          speak('Payment successful.');
          navigate('/dashboard');
        },
        prefill: {
          // You can prefill user details here
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment failed', error);
      speak('Sorry, your payment failed.');
      navigate('/dashboard');
    }
  };

  const handleCancel = () => {
    speak('Payment cancelled.');
    navigate('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="p-8 bg-white rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Confirm Payment</h2>
        <p className="mb-4">
          Do you confirm sending {amount} rupees to {receiver}?
        </p>
        <div className="flex justify-between">
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-white bg-green-500 rounded"
          >
            Confirm
          </button>
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-white bg-red-500 rounded"
          >
            Cancel
          </button>
        </div>
        {listening && <p className="mt-4">Listening for confirmation...</p>}
      </div>
    </div>
  );
};

export default PaymentConfirmationPage;
