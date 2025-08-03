import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiDownload, FiHeart, FiEye, FiShare2, FiStar } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';

const WallpaperCard = ({ wallpaper }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { currentUser } = useAuth();

  const handleDownload = async () => {
    try {
      // Create a temporary link to download the image
      const link = document.createElement('a');
      link.href = wallpaper.imageUrl;
      link.download = `${wallpaper.title}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // TODO: Track download in Firebase
      console.log('Downloaded:', wallpaper.title);
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  const handleLike = () => {
    if (!currentUser) {
      // TODO: Show login modal or redirect to login
      return;
    }
    setIsLiked(!isLiked);
    // TODO: Update like count in Firebase
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: wallpaper.title,
        text: wallpaper.description,
        url: window.location.origin + `/wallpaper/${wallpaper.id}`
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.origin + `/wallpaper/${wallpaper.id}`);
    }
  };

  return (
    <motion.div
      className="group relative overflow-hidden rounded-xl glass hover:shadow-2xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={wallpaper.imageUrl}
          alt={wallpaper.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300">
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleLike}
              className={`p-2 rounded-full glass ${isLiked ? 'text-red-400' : 'text-white'}`}
            >
              <FiHeart className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleShare}
              className="p-2 rounded-full glass text-white"
            >
              <FiShare2 className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Download Button */}
          <div className="absolute bottom-4 left-4 right-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload}
              className="w-full btn-primary flex items-center justify-center space-x-2 py-2"
            >
              <FiDownload className="w-4 h-4" />
              <span>Download</span>
            </motion.button>
          </div>
        </div>

        {/* Featured Badge */}
        {wallpaper.featured && (
          <div className="absolute top-4 left-4">
            <div className="flex items-center space-x-1 px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs">
              <FiStar className="w-3 h-3" />
              <span>Featured</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <Link to={`/wallpaper/${wallpaper.id}`}>
          <h3 className="text-lg font-semibold text-light mb-2 hover:text-primary transition-colors duration-200">
            {wallpaper.title}
          </h3>
        </Link>
        
        <p className="text-gray-400 text-sm mb-3 overflow-hidden" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {wallpaper.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {wallpaper.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs rounded-full bg-primary/20 text-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <FiDownload className="w-3 h-3" />
              <span>{wallpaper.downloads}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiHeart className="w-3 h-3" />
              <span>{wallpaper.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiEye className="w-3 h-3" />
              <span>{wallpaper.views}</span>
            </div>
          </div>
          
          <div className="text-xs uppercase tracking-wide">
            {wallpaper.orientation}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WallpaperCard; 