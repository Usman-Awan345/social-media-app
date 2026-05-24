// Sidebar component.
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Users, Heart, Edit3 } from 'lucide-react';
import { getAvatarUrl, handleAvatarError } from '../utils/avatar';

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="glass-card p-6 sticky top-20">
      <Link to={`/profile/${user?.username}`} className="flex items-center space-x-4 mb-6">
        <img
          src={getAvatarUrl(user)}
          alt={user?.name}
          onError={(event) => handleAvatarError(event, user)}
          className="w-16 h-16 rounded-full object-cover border-2 border-teal-500"
        />
        <div>
          <h3 className="font-bold text-lg">{user?.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">@{user?.username}</p>
        </div>
      </Link>

      <div className="space-y-4">
        <Link to={`/profile/${user?.username}`} className="sidebar-link">
          <User className="w-5 h-5" />
          <span>My Profile</span>
        </Link>
        
        <Link to="/explore" className="sidebar-link">
          <Users className="w-5 h-5" />
          <span>Explore Users</span>
        </Link>
        
        <Link to={`/profile/${user?.username}`} className="sidebar-link">
          <Heart className="w-5 h-5" />
          <span>My Posts</span>
        </Link>
        
        <Link to="/edit-profile" className="sidebar-link">
          <Edit3 className="w-5 h-5" />
          <span>Edit Profile</span>
        </Link>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
        <div className="flex justify-between text-center">
          <div>
            <p className="font-bold text-lg">{user?.followers?.length || 0}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Followers</p>
          </div>
          <div>
            <p className="font-bold text-lg">{user?.following?.length || 0}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Following</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

