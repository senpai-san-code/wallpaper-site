import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import WallpaperCard from '../wallpapers/WallpaperCard';

const FeaturedSection = ({ wallpapers }) => {
  if (!wallpapers || wallpapers.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FiStar className="w-6 h-6 text-yellow-400" />
            <h2 className="text-3xl font-bold gradient-text">Featured Wallpapers</h2>
            <FiStar className="w-6 h-6 text-yellow-400" />
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Handpicked wallpapers from our community. Discover the best of PixelRealm.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wallpapers.map((wallpaper, index) => (
            <motion.div
              key={wallpaper.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <WallpaperCard wallpaper={wallpaper} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection; 