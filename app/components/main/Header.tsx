'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Container, Button } from '../support';

interface HeaderProps {
  cartCount?: number;
}

export default function Header({ cartCount = 0 }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b-2 border-black sticky top-0 z-40">
      <Container>
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src="/logo.svg" 
                alt="Trim Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xl font-bold text-black hidden sm:inline">TRIM</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-black font-semibold hover:text-gray-600 transition">
              Home
            </Link>
            <Link href="/shop" className="text-black font-semibold hover:text-gray-600 transition">
              Shop
            </Link>
            <Link href="/about" className="text-black font-semibold hover:text-gray-600 transition">
              About
            </Link>
            <Link href="/contact" className="text-black font-semibold hover:text-gray-600 transition">
              Contact
            </Link>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative group">
              <div className="w-11 h-11 border-2 border-black rounded-xl flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                </svg>
              </div>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm group-hover:bg-red-600 transition-colors">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-8 h-8 border-2 border-black rounded flex items-center justify-center hover:bg-gray-100 transition font-semibold"
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t-2 border-black pt-4 flex flex-col gap-3">
            <Link href="/" className="text-black font-semibold hover:text-gray-600 transition py-2">
              Home
            </Link>
            <Link href="/shop" className="text-black font-semibold hover:text-gray-600 transition py-2">
              Shop
            </Link>
            <Link href="/about" className="text-black font-semibold hover:text-gray-600 transition py-2">
              About
            </Link>
            <Link href="/contact" className="text-black font-semibold hover:text-gray-600 transition py-2">
              Contact
            </Link>
          </nav>
        )}
      </Container>
    </header>
  );
}
