import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

 
  const navigate = useNavigate();

 
  const handleSubmit = (y) => {
    y.preventDefault(); 
    console.log('Registered:', { name, email, password }); 
    
    navigate('/');
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold text-center mb-6 text-indigo-600">Register</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(y) => setName(y.target.value)}
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />
       
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(y) => setEmail(y.target.value)} 
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(y) => setPassword(y.target.value)} 
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700 transition duration-300"
        >
          Register
        </button>
      </form>

    
      <p className="mt-4 text-center text-sm">
        Already registered? <Link to="/login" className="text-indigo-600 hover:underline">Login</Link>
      </p>
    </div>
  );
}

export default Register;
