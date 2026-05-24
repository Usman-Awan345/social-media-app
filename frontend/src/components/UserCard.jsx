// UserCard component.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { getAvatarUrl, handleAvatarError } from '../utils/avatar';

const UserCard = ({ user: userData, onFollowChange }) => {
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(
    user?.following?.includes(userData._id) || false
  );
  const [loading, setLoading] = useState(false);

  const handleFollow = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await api.put(`/users/follow/${userData._id}`);
      setIsFollowing(!isFollowing);
      toast.success(isFollowing ? 'Unfollowed' : 'Followed');
      if (onFollowChange) onFollowChange();
    } catch (error) {
      toast.error('Error following user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card p-4 flex items-center justify-between"
    >
      <Link to={`/profile/${userData.username}`} className="flex items-center space-x-3 flex-1">
        <img
          src={getAvatarUrl(userData)}
          alt={userData.name}
          onError={(event) => handleAvatarError(event, userData)}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold hover:text-teal-600 transition-colors">
            {userData.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">@{userData.username}</p>
          {userData.bio && <p className="text-xs text-gray-400 mt-1 line-clamp-1">{userData.bio}</p>}
        </div>
      </Link>
      
      {userData._id !== user?._id && (
        <button
          onClick={handleFollow}
          disabled={loading}
          className={`p-2 rounded-lg transition-colors ${
            isFollowing
              ? 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-200'
              : 'bg-teal-600 text-white hover:bg-teal-700'
          }`}
        >
          {isFollowing ? <UserCheck className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
        </button>
      )}
    </motion.div>
  );
};

export default UserCard;

