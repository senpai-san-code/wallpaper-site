import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiDownload, FiHeart, FiEye, FiSettings, FiUser } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import WallpaperGrid from '../components/wallpapers/WallpaperGrid';

const Dashboard = () => {
  const { currentUser, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [userWallpapers, setUserWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration
  useEffect(() => {
    const mockWallpapers = [
      {
        id: '1',
        title: 'My First Upload',
        description: 'A beautiful landscape I captured',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'nature',
        tags: ['nature', 'landscape'],
        orientation: 'landscape',
        downloads: 45,
        likes: 12,
        views: 234,
        status: 'approved'
      },
      {
        id: '2',
        title: 'Abstract Dreams',
        description: 'Digital art creation',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'abstract',
        tags: ['abstract', 'digital'],
        orientation: 'landscape',
        downloads: 23,
        likes: 8,
        views: 156,
        status: 'pending'
      }
    ];

    setTimeout(() => {
      setUserWallpapers(mockWallpapers);
      setLoading(false);
    }, 1000);
  }, []);

  const stats = [
    {
      title: 'Total Uploads',
      value: userWallpapers.length,
      icon: FiUpload,
      color: 'text-blue-400'
    },
    {
      title: 'Total Downloads',
      value: userWallpapers.reduce((sum, w) => sum + w.downloads, 0),
      icon: FiDownload,
      color: 'text-green-400'
    },
    {
      title: 'Total Likes',
      value: userWallpapers.reduce((sum, w) => sum + w.likes, 0),
      icon: FiHeart,
      color: 'text-red-400'
    },
    {
      title: 'Total Views',
      value: userWallpapers.reduce((sum, w) => sum + w.views, 0),
      icon: FiEye,
      color: 'text-purple-400'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: FiUser },
    { id: 'uploads', name: 'My Uploads', icon: FiUpload },
    { id: 'settings', name: 'Settings', icon: FiSettings }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Welcome back, {userProfile?.username || currentUser?.email}!
          </h1>
          <p className="text-gray-300">
            Manage your wallpapers and track your progress
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-light">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full bg-white/5 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex space-x-1 glass rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-gray-300 hover:text-light'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Recent Activity */}
              <div className="card">
                <h3 className="text-xl font-semibold text-light mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {userWallpapers.slice(0, 3).map((wallpaper) => (
                    <div key={wallpaper.id} className="flex items-center space-x-4 p-4 glass rounded-lg">
                      <img
                        src={wallpaper.imageUrl}
                        alt={wallpaper.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="text-light font-medium">{wallpaper.title}</h4>
                        <p className="text-gray-400 text-sm">{wallpaper.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span>{wallpaper.downloads} downloads</span>
                          <span>{wallpaper.likes} likes</span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            wallpaper.status === 'approved' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {wallpaper.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'uploads' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-light">My Uploads</h3>
                <button className="btn-primary">
                  Upload New Wallpaper
                </button>
              </div>
              
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-gray-700 rounded-lg h-64 mb-4"></div>
                      <div className="h-4 bg-gray-700 rounded mb-2"></div>
                      <div className="h-3 bg-gray-700 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <WallpaperGrid wallpapers={userWallpapers} />
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="card">
              <h3 className="text-xl font-semibold text-light mb-6">Account Settings</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-light mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={userProfile?.username || ''}
                    className="input-field w-full"
                    placeholder="Enter username"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-light mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={currentUser?.email || ''}
                    className="input-field w-full"
                    disabled
                  />
                </div>
                
                <button className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard; 