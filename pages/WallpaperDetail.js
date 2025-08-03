import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiDownload, FiHeart, FiShare2, FiStar, FiUser, FiEye, FiMessageCircle } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const WallpaperDetail = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const [wallpaper, setWallpaper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Mock data for demonstration
  useEffect(() => {
    const mockWallpaper = {
      id: id,
      title: 'Cosmic Dreams',
      description: 'A beautiful space wallpaper featuring a stunning nebula with vibrant colors. Perfect for space enthusiasts and those who love cosmic art.',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
      category: 'space',
      tags: ['space', 'cosmic', 'nebula', 'galaxy', 'stars'],
      orientation: 'landscape',
      downloads: 1250,
      likes: 89,
      views: 3400,
      featured: true,
      uploader: {
        username: 'SpaceArtist',
        avatar: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100'
      },
      createdAt: '2024-01-15T10:30:00Z',
      resolution: '3840x2160',
      fileSize: '2.4 MB'
    };

    setTimeout(() => {
      setWallpaper(mockWallpaper);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleDownload = async () => {
    try {
      const link = document.createElement('a');
      link.href = wallpaper.imageUrl;
      link.download = `${wallpaper.title}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Download started!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download wallpaper');
    }
  };

  const handleLike = () => {
    if (!currentUser) {
      toast.error('Please login to like wallpapers');
      return;
    }
    setIsLiked(!isLiked);
    toast.success(isLiked ? 'Removed from likes' : 'Added to likes');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: wallpaper.title,
        text: wallpaper.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleRating = (value) => {
    if (!currentUser) {
      toast.error('Please login to rate wallpapers');
      return;
    }
    setRating(value);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error('Please login to leave a review');
      return;
    }
    if (!review.trim()) {
      toast.error('Please enter a review');
      return;
    }
    
    // TODO: Submit review to Firebase
    console.log('Submitting review:', { rating, review });
    toast.success('Review submitted successfully!');
    setReview('');
    setShowReviewForm(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!wallpaper) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-light mb-2">Wallpaper not found</h2>
          <p className="text-gray-400 mb-4">The wallpaper you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="card p-0 overflow-hidden">
              <div className="relative">
                <img
                  src={wallpaper.imageUrl}
                  alt={wallpaper.title}
                  className="w-full h-auto rounded-lg"
                />
                
                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleLike}
                    className={`p-3 rounded-full glass ${isLiked ? 'text-red-400' : 'text-white'}`}
                  >
                    <FiHeart className="w-5 h-5" fill={isLiked ? 'currentColor' : 'none'} />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleShare}
                    className="p-3 rounded-full glass text-white"
                  >
                    <FiShare2 className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Featured Badge */}
                {wallpaper.featured && (
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center space-x-1 px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-sm">
                      <FiStar className="w-4 h-4" />
                      <span>Featured</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-light mb-2">{wallpaper.title}</h1>
              <p className="text-gray-300 text-lg">{wallpaper.description}</p>
            </div>

            {/* Uploader Info */}
            <div className="flex items-center space-x-3">
              <img
                src={wallpaper.uploader.avatar}
                alt={wallpaper.uploader.username}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="text-light font-medium">by {wallpaper.uploader.username}</p>
                <p className="text-gray-400 text-sm">
                  {new Date(wallpaper.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 glass rounded-lg">
                <FiDownload className="w-6 h-6 text-green-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-light">{wallpaper.downloads}</p>
                <p className="text-gray-400 text-sm">Downloads</p>
              </div>
              <div className="text-center p-4 glass rounded-lg">
                <FiHeart className="w-6 h-6 text-red-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-light">{wallpaper.likes}</p>
                <p className="text-gray-400 text-sm">Likes</p>
              </div>
              <div className="text-center p-4 glass rounded-lg">
                <FiEye className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-light">{wallpaper.views}</p>
                <p className="text-gray-400 text-sm">Views</p>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-lg font-semibold text-light mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {wallpaper.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* File Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 glass rounded-lg">
                <p className="text-gray-400 text-sm">Resolution</p>
                <p className="text-light font-medium">{wallpaper.resolution}</p>
              </div>
              <div className="p-4 glass rounded-lg">
                <p className="text-gray-400 text-sm">File Size</p>
                <p className="text-light font-medium">{wallpaper.fileSize}</p>
              </div>
            </div>

            {/* Download Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownload}
              className="btn-primary w-full flex items-center justify-center space-x-2 py-4 text-lg"
            >
              <FiDownload className="w-5 h-5" />
              <span>Download Wallpaper</span>
            </motion.button>

            {/* Rating Section */}
            <div className="card">
              <h3 className="text-lg font-semibold text-light mb-4">Rate this wallpaper</h3>
              
              {!showReviewForm ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRating(star)}
                        className={`text-2xl ${star <= rating ? 'text-yellow-400' : 'text-gray-400'}`}
                      >
                        ★
                      </button>
                    ))}
                    <span className="text-gray-400 ml-2">{rating}/5</span>
                  </div>
                  
                  <button
                    onClick={() => setShowReviewForm(true)}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <FiMessageCircle className="w-4 h-4" />
                    <span>Write a review</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Share your thoughts about this wallpaper..."
                    rows={4}
                    className="input-field w-full"
                  />
                  <div className="flex space-x-3">
                    <button type="submit" className="btn-primary">
                      Submit Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WallpaperDetail; 