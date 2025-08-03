import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiDownload, FiHeart, FiEye } from 'react-icons/fi';
import WallpaperGrid from '../components/wallpapers/WallpaperGrid';
import FilterSidebar from '../components/wallpapers/FilterSidebar';
import HeroSection from '../components/home/HeroSection';
import FeaturedSection from '../components/home/FeaturedSection';

const Home = () => {
  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    orientation: '',
    color: '',
    tags: []
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for demonstration
  useEffect(() => {
    const mockWallpapers = [
      {
        id: '1',
        title: 'Cosmic Dreams',
        description: 'A beautiful space wallpaper with nebula',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'space',
        tags: ['space', 'cosmic', 'nebula'],
        orientation: 'landscape',
        downloads: 1250,
        likes: 89,
        views: 3400,
        featured: true
      },
      {
        id: '2',
        title: 'Mountain Sunset',
        description: 'Peaceful mountain landscape at golden hour',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'nature',
        tags: ['nature', 'mountains', 'sunset'],
        orientation: 'landscape',
        downloads: 890,
        likes: 67,
        views: 2100,
        featured: false
      },
      {
        id: '3',
        title: 'Abstract Waves',
        description: 'Colorful abstract digital art',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'abstract',
        tags: ['abstract', 'digital', 'waves'],
        orientation: 'landscape',
        downloads: 567,
        likes: 45,
        views: 1800,
        featured: false
      },
      {
        id: '4',
        title: 'Anime Character',
        description: 'Beautiful anime artwork',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'anime',
        tags: ['anime', 'character', 'art'],
        orientation: 'portrait',
        downloads: 1200,
        likes: 95,
        views: 4200,
        featured: true
      }
    ];

    setTimeout(() => {
      setWallpapers(mockWallpapers);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredWallpapers = wallpapers.filter(wallpaper => {
    const matchesSearch = wallpaper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         wallpaper.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         wallpaper.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = !filters.category || wallpaper.category === filters.category;
    const matchesOrientation = !filters.orientation || wallpaper.orientation === filters.orientation;
    
    return matchesSearch && matchesCategory && matchesOrientation;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search wallpapers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field w-full pl-10"
            />
          </div>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center space-x-2"
          >
            <FiFilter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Mobile Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4"
          >
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </motion.div>
        )}
      </div>

      {/* Featured Section */}
      <FeaturedSection wallpapers={wallpapers.filter(w => w.featured)} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Filters */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>

          {/* Wallpaper Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-light">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'All Wallpapers'}
              </h2>
              <span className="text-gray-400">
                {filteredWallpapers.length} wallpapers
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-700 rounded-lg h-64 mb-4"></div>
                    <div className="h-4 bg-gray-700 rounded mb-2"></div>
                    <div className="h-3 bg-gray-700 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : (
              <WallpaperGrid wallpapers={filteredWallpapers} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 