'use client';

import { useState } from 'react';
import { categories } from '@/app/data/products';
import { Button, Badge } from '../support';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-8">
      <div className="hidden md:flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 rounded font-semibold transition ${
              selectedCategory === category
                ? 'bg-black text-white'
                : 'bg-white border-2 border-black text-black hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Mobile Dropdown */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-black text-white px-4 py-2 rounded font-semibold flex items-center justify-between"
        >
          {selectedCategory}
          <span>{isOpen ? '▲' : '▼'}</span>
        </button>
        {isOpen && (
          <div className="absolute mt-1 bg-white border-2 border-black rounded w-full left-0 right-0 z-10 shadow-lg">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  onCategoryChange(category);
                  setIsOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-gray-200 last:border-b-0"
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
