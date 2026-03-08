import React, { useState, useEffect } from 'react';
import api from '../services/api';

const TransactionHistoryPage = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await api.get('/transactions');
        setTransactions(response.data);
      } catch (error) {
        console.error('Failed to fetch transactions', error);
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Transaction History</h1>
      <ul className="mt-8">
        {transactions.map((tx) => (
          <li key={tx._id} className="p-4 mb-4 bg-white rounded shadow-md">
            <p>Receiver: {tx.receiver}</p>
            <p>Amount: {tx.amount}</p>
            <p>Status: {tx.status}</p>
            <p>Date: {new Date(tx.timestamp).toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionHistoryPage;
