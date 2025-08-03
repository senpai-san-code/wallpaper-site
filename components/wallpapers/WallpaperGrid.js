import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiHeart, FiEye, FiShare2 } from 'react-icons/fi';
import WallpaperCard from './WallpaperCard';

const WallpaperGrid = ({ wallpapers }) => {
  if (!wallpapers || wallpapers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg">No wallpapers found</div>
        <p className="text-gray-500 mt-2">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {wallpapers.map((wallpaper, index) => (
        <motion.div
          key={wallpaper.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <WallpaperCard wallpaper={wallpaper} />
        </motion.div>
      ))}
    </div>
  );
};

export default WallpaperGrid; 