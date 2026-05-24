// Profile page.
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import api from '../api/axios';
import { MapPin, Calendar, Edit2, UserPlus, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import moment from 'moment';
import { getAvatarUrl, handleAvatarError } from '../utils/avatar';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const { data: user } = await api.get(`/users/username/${encodeURIComponent(username)}`);
      setProfileUser(user);
      setIsFollowing(currentUser?.following?.some((followedUser) => (
        followedUser?._id ? followedUser._id === user._id : followedUser === user._id
      )) || false);
      const { data: userPosts } = await api.get(`/posts/user/${user._id}`);
      setPosts(userPosts);
    } catch (error) {
      console.error('Error fetching profile');
      setErrorMessage(error.response?.data?.message || 'Profile could not be loaded. Please try again.');
      setProfileUser(null);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (followLoading) return;
    setFollowLoading(true);
    try {
      await api.put(`/users/follow/${profileUser._id}`);
      setIsFollowing(!isFollowing);
      fetchProfile();
    } catch (error) {
      console.error('Error following user');
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!profileUser) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="glass-card p-8 text-center">
          <p className="font-semibold">{errorMessage || 'User not found'}</p>
          <Link to="/" className="btn-primary inline-flex mt-4">Back home</Link>
        </div>
      </div>
    );
  }

  const isOwnProfile = currentUser?._id === profileUser._id;

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card overflow-hidden"
      >
        {/* Cover Image */}
        <div className="relative h-48 md:h-64 bg-gradient-to-r from-teal-600 to-amber-500">
          {profileUser.coverImage && (
            <img src={profileUser.coverImage} alt="Cover" className="w-full h-full object-cover" />
          )}
        </div>

        {/* Profile Info */}
        <div className="relative px-6 pb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end -mt-16 mb-6">
            <div className="flex items-end space-x-4">
              <img
                src={getAvatarUrl(profileUser)}
                alt={profileUser.name}
                onError={(event) => handleAvatarError(event, profileUser)}
                className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-800 object-cover"
              />
              <div className="pb-2">
                <h1 className="text-2xl font-bold">{profileUser.name}</h1>
                <p className="text-gray-500 dark:text-gray-400">@{profileUser.username}</p>
              </div>
            </div>
            
            {isOwnProfile ? (
              <Link to="/edit-profile" className="btn-secondary flex items-center space-x-2 mt-4 md:mt-0">
                <Edit2 className="w-4 h-4" />
                <span>Edit Profile</span>
              </Link>
            ) : (
              <button
                onClick={handleFollow}
                disabled={followLoading}
                className={`btn-primary flex items-center space-x-2 mt-4 md:mt-0 ${
                  isFollowing ? 'bg-gray-500 hover:bg-gray-600' : ''
                }`}
              >
                {isFollowing ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
              </button>
            )}
          </div>

          {/* Bio */}
          {profileUser.bio && (
            <p className="text-gray-700 dark:text-gray-300 mb-4">{profileUser.bio}</p>
          )}

          {/* Stats */}
          <div className="flex space-x-6 border-t border-gray-200 dark:border-slate-700 pt-4">
            <div>
              <span className="font-bold text-lg">{posts.length}</span>
              <span className="text-gray-500 ml-1">Posts</span>
            </div>
            <div>
              <span className="font-bold text-lg">{profileUser.followers?.length || 0}</span>
              <span className="text-gray-500 ml-1">Followers</span>
            </div>
            <div>
              <span className="font-bold text-lg">{profileUser.following?.length || 0}</span>
              <span className="text-gray-500 ml-1">Following</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Posts */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-6">Posts</h2>
        {posts.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <p className="text-gray-500">No posts yet</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} onPostUpdate={fetchProfile} />
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;
