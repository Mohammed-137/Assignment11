import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="bg-amber-50 min-h-screen flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">About Fitness App</h1>
      <div className="bg-pink-100 p-5 rounded-lg shadow-md mb-6 max-w-lg">
        <p className="text-xl text-blue-900 font-medium">
          This app helps users track their fitness activities and stay motivated!
        </p>
      </div>
      <img
        src="https://templatic.com/wp/wp-content/uploads/2022/02/fitness-programs.png"
        alt="Fitness"
        className="w-full max-w-md h-auto rounded-lg shadow-lg hover:scale-105 transform transition duration-300"
      />
      <Link to="/" className="mt-6 text-blue-600 hover:underline font-semibold">Back to Home</Link>
    </div>
  );
}

export default About;
