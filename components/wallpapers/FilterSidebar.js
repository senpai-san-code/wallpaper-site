import React from 'react';
import { motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const FilterSidebar = ({ filters, setFilters }) => {
  const categories = [
    { id: 'nature', name: 'Nature', count: 1250 },
    { id: 'abstract', name: 'Abstract', count: 890 },
    { id: 'space', name: 'Space', count: 567 },
    { id: 'anime', name: 'Anime', count: 432 },
    { id: 'minimal', name: 'Minimal', count: 321 },
    { id: 'dark', name: 'Dark', count: 298 },
    { id: 'light', name: 'Light', count: 245 },
    { id: 'colorful', name: 'Colorful', count: 198 }
  ];

  const orientations = [
    { id: 'landscape', name: 'Landscape', count: 2340 },
    { id: 'portrait', name: 'Portrait', count: 1560 },
    { id: 'square', name: 'Square', count: 890 }
  ];

  const colors = [
    { id: 'red', name: 'Red', count: 234 },
    { id: 'blue', name: 'Blue', count: 456 },
    { id: 'green', name: 'Green', count: 345 },
    { id: 'purple', name: 'Purple', count: 234 },
    { id: 'orange', name: 'Orange', count: 123 },
    { id: 'pink', name: 'Pink', count: 89 },
    { id: 'yellow', name: 'Yellow', count: 67 },
    { id: 'black', name: 'Black', count: 234 },
    { id: 'white', name: 'White', count: 156 }
  ];

  const handleCategoryChange = (categoryId) => {
    setFilters(prev => ({
      ...prev,
      category: prev.category === categoryId ? '' : categoryId
    }));
  };

  const handleOrientationChange = (orientationId) => {
    setFilters(prev => ({
      ...prev,
      orientation: prev.orientation === orientationId ? '' : orientationId
    }));
  };

  const handleColorChange = (colorId) => {
    setFilters(prev => ({
      ...prev,
      color: prev.color === colorId ? '' : colorId
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      orientation: '',
      color: '',
      tags: []
    });
  };

  const hasActiveFilters = filters.category || filters.orientation || filters.color || filters.tags.length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-light">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary hover:text-primary-dark transition-colors duration-200"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-sm font-medium text-light mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.id} className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.category === category.id}
                  onChange={() => handleCategoryChange(category.id)}
                  className="w-4 h-4 text-primary bg-transparent border-gray-600 rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-gray-300">{category.name}</span>
              </div>
              <span className="text-xs text-gray-500">{category.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Orientations */}
      <div>
        <h4 className="text-sm font-medium text-light mb-3">Orientation</h4>
        <div className="space-y-2">
          {orientations.map((orientation) => (
            <label key={orientation.id} className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.orientation === orientation.id}
                  onChange={() => handleOrientationChange(orientation.id)}
                  className="w-4 h-4 text-primary bg-transparent border-gray-600 rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-gray-300">{orientation.name}</span>
              </div>
              <span className="text-xs text-gray-500">{orientation.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h4 className="text-sm font-medium text-light mb-3">Colors</h4>
        <div className="grid grid-cols-2 gap-2">
          {colors.map((color) => (
            <label key={color.id} className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.color === color.id}
                  onChange={() => handleColorChange(color.id)}
                  className="w-4 h-4 text-primary bg-transparent border-gray-600 rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-gray-300">{color.name}</span>
              </div>
              <span className="text-xs text-gray-500">{color.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="pt-4 border-t border-white/10">
          <h4 className="text-sm font-medium text-light mb-3">Active Filters</h4>
          <div className="flex flex-wrap gap-2">
            {filters.category && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center space-x-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs"
              >
                <span>{categories.find(c => c.id === filters.category)?.name}</span>
                <button
                  onClick={() => handleCategoryChange(filters.category)}
                  className="ml-1 hover:text-primary-dark"
                >
                  <FiX className="w-3 h-3" />
                </button>
              </motion.span>
            )}
            
            {filters.orientation && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center space-x-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs"
              >
                <span>{orientations.find(o => o.id === filters.orientation)?.name}</span>
                <button
                  onClick={() => handleOrientationChange(filters.orientation)}
                  className="ml-1 hover:text-primary-dark"
                >
                  <FiX className="w-3 h-3" />
                </button>
              </motion.span>
            )}
            
            {filters.color && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center space-x-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs"
              >
                <span>{colors.find(c => c.id === filters.color)?.name}</span>
                <button
                  onClick={() => handleColorChange(filters.color)}
                  className="ml-1 hover:text-primary-dark"
                >
                  <FiX className="w-3 h-3" />
                </button>
              </motion.span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar; 