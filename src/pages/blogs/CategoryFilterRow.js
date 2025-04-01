// src/components/CategoryFilterRow.jsx
import React from 'react';

const CategoryFilterRow = ({ items, selectedId, onSelect }) => {
  return (
    <div className="flex overflow-x-auto space-x-2 py-2">
      {items.map(item => (
        <button
          key={item._id}
          onClick={() => onSelect(item._id)}
          className={`px-4 py-2 rounded-full border transition-colors duration-200 whitespace-nowrap ${
            selectedId === item._id
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
          }`}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilterRow;
