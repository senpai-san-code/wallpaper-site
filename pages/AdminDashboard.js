import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiImage, FiDownload, FiEye, FiCheck, FiX, FiStar, FiTrendingUp } from 'react-icons/fi';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [pendingWallpapers, setPendingWallpapers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration
  useEffect(() => {
    const mockPendingWallpapers = [
      {
        id: '1',
        title: 'Mountain Sunset',
        uploader: 'NatureLover',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'nature',
        uploadedAt: '2024-01-15T10:30:00Z'
      },
      {
        id: '2',
        title: 'Abstract Waves',
        uploader: 'DigitalArtist',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        category: 'abstract',
        uploadedAt: '2024-01-14T15:45:00Z'
      }
    ];

    const mockUsers = [
      {
        id: '1',
        username: 'NatureLover',
        email: 'nature@example.com',
        uploads: 12,
        downloads: 450,
        status: 'active'
      },
      {
        id: '2',
        username: 'DigitalArtist',
        email: 'digital@example.com',
        uploads: 8,
        downloads: 320,
        status: 'active'
      }
    ];

    setTimeout(() => {
      setPendingWallpapers(mockPendingWallpapers);
      setUsers(mockUsers);
      setLoading(false);
    }, 1000);
  }, []);

  const stats = [
    {
      title: 'Total Users',
      value: '1,234',
      icon: FiUsers,
      color: 'text-blue-400',
      change: '+12%'
    },
    {
      title: 'Total Wallpapers',
      value: '5,678',
      icon: FiImage,
      color: 'text-green-400',
      change: '+8%'
    },
    {
      title: 'Total Downloads',
      value: '45,678',
      icon: FiDownload,
      color: 'text-purple-400',
      change: '+15%'
    },
    {
      title: 'Total Views',
      value: '234,567',
      icon: FiEye,
      color: 'text-orange-400',
      change: '+23%'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'pending', name: 'Pending Approvals' },
    { id: 'users', name: 'User Management' },
    { id: 'analytics', name: 'Analytics' }
  ];

  const handleApprove = (wallpaperId) => {
    setPendingWallpapers(prev => prev.filter(w => w.id !== wallpaperId));
    // TODO: Update in Firebase
    console.log('Approved wallpaper:', wallpaperId);
  };

  const handleReject = (wallpaperId) => {
    setPendingWallpapers(prev => prev.filter(w => w.id !== wallpaperId));
    // TODO: Update in Firebase
    console.log('Rejected wallpaper:', wallpaperId);
  };

  const handleBanUser = (userId) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: 'banned' } : user
    ));
    // TODO: Update in Firebase
    console.log('Banned user:', userId);
  };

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
            Admin Dashboard
          </h1>
          <p className="text-gray-300">
            Manage users, approve wallpapers, and monitor analytics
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
                  <p className="text-green-400 text-sm">{stat.change} from last month</p>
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
                className={`flex-1 px-4 py-2 rounded-md transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-gray-300 hover:text-light'
                }`}
              >
                {tab.name}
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <div className="card">
                <h3 className="text-xl font-semibold text-light mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 glass rounded-lg">
                    <FiImage className="w-5 h-5 text-green-400" />
                    <div className="flex-1">
                      <p className="text-light">New wallpaper uploaded</p>
                      <p className="text-gray-400 text-sm">Mountain Sunset by NatureLover</p>
                    </div>
                    <span className="text-gray-500 text-sm">2h ago</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 glass rounded-lg">
                    <FiUsers className="w-5 h-5 text-blue-400" />
                    <div className="flex-1">
                      <p className="text-light">New user registered</p>
                      <p className="text-gray-400 text-sm">DigitalArtist joined</p>
                    </div>
                    <span className="text-gray-500 text-sm">4h ago</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <h3 className="text-xl font-semibold text-light mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full btn-primary flex items-center justify-center space-x-2">
                    <FiCheck className="w-4 h-4" />
                    <span>Review Pending Wallpapers</span>
                  </button>
                  <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                    <FiUsers className="w-4 h-4" />
                    <span>Manage Users</span>
                  </button>
                  <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                    <FiTrendingUp className="w-4 h-4" />
                    <span>View Analytics</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pending' && (
            <div className="card">
              <h3 className="text-xl font-semibold text-light mb-6">Pending Approvals</h3>
              
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gray-700 rounded-lg"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-700 rounded mb-2"></div>
                          <div className="h-3 bg-gray-700 rounded w-2/3"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingWallpapers.map((wallpaper) => (
                    <div key={wallpaper.id} className="flex items-center space-x-4 p-4 glass rounded-lg">
                      <img
                        src={wallpaper.imageUrl}
                        alt={wallpaper.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="text-light font-medium">{wallpaper.title}</h4>
                        <p className="text-gray-400 text-sm">by {wallpaper.uploader}</p>
                        <p className="text-gray-500 text-xs">
                          {new Date(wallpaper.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleApprove(wallpaper.id)}
                          className="p-2 rounded-full bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors duration-200"
                        >
                          <FiCheck className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleReject(wallpaper.id)}
                          className="p-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors duration-200"
                        >
                          <FiX className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {pendingWallpapers.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-gray-400">No pending wallpapers to approve</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div className="card">
              <h3 className="text-xl font-semibold text-light mb-6">User Management</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 text-light font-medium">User</th>
                      <th className="text-left py-3 text-light font-medium">Uploads</th>
                      <th className="text-left py-3 text-light font-medium">Downloads</th>
                      <th className="text-left py-3 text-light font-medium">Status</th>
                      <th className="text-left py-3 text-light font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-white/5">
                        <td className="py-3">
                          <div>
                            <p className="text-light font-medium">{user.username}</p>
                            <p className="text-gray-400 text-sm">{user.email}</p>
                          </div>
                        </td>
                        <td className="py-3 text-light">{user.uploads}</td>
                        <td className="py-3 text-light">{user.downloads}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            user.status === 'active' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-red-500/20 text-red-400'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <button
                            onClick={() => handleBanUser(user.id)}
                            className="text-red-400 hover:text-red-300 transition-colors duration-200"
                          >
                            {user.status === 'active' ? 'Ban' : 'Unban'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Popular Categories */}
              <div className="card">
                <h3 className="text-xl font-semibold text-light mb-4">Popular Categories</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Nature', count: 1250, percentage: 25 },
                    { name: 'Abstract', count: 890, percentage: 18 },
                    { name: 'Space', count: 567, percentage: 11 },
                    { name: 'Anime', count: 432, percentage: 9 }
                  ].map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <span className="text-light">{category.name}</span>
                      <div className="flex items-center space-x-3">
                        <div className="w-24 bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${category.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-gray-400 text-sm">{category.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Trends */}
              <div className="card">
                <h3 className="text-xl font-semibold text-light mb-4">Recent Trends</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 glass rounded-lg">
                    <div>
                      <p className="text-light font-medium">Downloads</p>
                      <p className="text-gray-400 text-sm">Last 7 days</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-light">+15%</p>
                      <p className="text-green-400 text-sm">↑ Trending up</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 glass rounded-lg">
                    <div>
                      <p className="text-light font-medium">New Users</p>
                      <p className="text-gray-400 text-sm">Last 7 days</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-light">+8%</p>
                      <p className="text-green-400 text-sm">↑ Growing</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard; 