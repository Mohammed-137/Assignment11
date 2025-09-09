import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-indigo-600 font-bold border-b-2 border-indigo-600'
      : 'text-gray-600 hover:text-indigo-600';

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="text-xl font-bold text-indigo-600">FitnessApp</div>
      <div className="flex space-x-6">
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/users" className={linkClass}>Users</NavLink>
        <NavLink to="/register" className={linkClass}>Register</NavLink>
        <NavLink to="/login" className={linkClass}>Login</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
