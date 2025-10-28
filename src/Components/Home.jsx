import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <header className="bg-red-500 shadow-md py-4 px-8 flex justify-between items-center sticky top-0">
          <h1 className="text-2xl font-bold text-white">upDate</h1>
          <nav className="space-x-6">
            <Link className="text-white" to="/">
              Home
            </Link>
            <Link className="text-white" to="/login">
              Login
            </Link>
            <Link className="text-white" to="/register">
              Register
            </Link>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="flex flex-col md:flex-row justify-center items-center flex-grow px-8 md:px-20 py-20">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Welcome to the Event!
            </h2>
            <p className="text-gray-600 mb-8">
              Join our interactive workshop & earn your Participation
              Certificate instantly after completing the quiz. Fill out the form
              below
            </p>
            <div className="space-x-4">
              
                <Link className="text-white" to="/register">
                <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">Get Started</button>
                  
                   
                </Link>
             
        
              {/* <button className="border border-red-600 text-red-600 px-6 py-3 rounded-lg hover:bg-red-50 transition">
                Learn More
              </button> */}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white text-center py-6 border-t text-gray-500">
          © Copyright {new Date().getFullYear()} upDate. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Home;
