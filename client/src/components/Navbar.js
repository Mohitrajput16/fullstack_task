import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Flipr Task</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        <Link to="/admin" className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600">Admin Panel</Link>
      </div>
    </nav>
  );
};

export default Navbar;