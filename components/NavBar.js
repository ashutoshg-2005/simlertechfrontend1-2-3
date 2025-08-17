"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="font-bold text-xl text-gray-800">
          <span className="text-blue-600">My</span>Platform
        </div>
        
        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          aria-label="Toggle menu"
          onClick={toggleMenu}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        
        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center space-x-8">
          <li>
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Contact
            </Link>
          </li>
          <li>
            <Link 
              href="/signup" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 shadow-sm"
            >
              Sign Up
            </Link>
          </li>
        </ul>
        
        {/* Mobile navigation */}
        <ul className={`${isMenuOpen ? 'flex' : 'hidden'} md:hidden flex-col space-y-4 absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-6 shadow-lg`}>
          <li>
            <Link 
              href="/" 
              className="block text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors duration-200"
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              className="block text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors duration-200"
              onClick={closeMenu}
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className="block text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors duration-200"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </li>
          <li>
            <Link 
              href="/signup" 
              className="block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-center transition-colors duration-200"
              onClick={closeMenu}
            >
              Sign Up
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
