import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="flex items-center justify-between p-4 text-white bg-blue-500">
      <Link to="/" className="text-xl font-bold">
        Speak to Spend
      </Link>
      <div>
        {user ? (
          <>
            <Link to="/dashboard" className="mr-4">
              Dashboard
            </Link>
            <Link to="/transactions" className="mr-4">
              Transactions
            </Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="mr-4">
              Login
            </Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
