// PostCard component.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import moment from 'moment';
import { getAvatarUrl, handleAvatarError } from '../utils/avatar';

const PostCard = ({ post, onPostUpdate }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes || []);
  const [isLiking, setIsLiking] = useState(false);

  const handleLike = async () => {
    if (isLiking) return;
    setIsLiking(true);
    try {
      await api.put(`/posts/like/${post._id}`);
      const isLiked = likes.includes(user._id);
      if (isLiked) {
        setLikes(likes.filter(id => id !== user._id));
      } else {
        setLikes([...likes, user._id]);
      }
    } catch (error) {
      toast.error('Error liking post');
    } finally {
      setIsLiking(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.delete(`/posts/${post._id}`);
        toast.success('Post deleted');
        if (onPostUpdate) onPostUpdate();
      } catch (error) {
        toast.error('Error deleting post');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-start justify-between">
        <Link to={`/profile/${post.user.username}`} className="flex items-center space-x-3">
          <img
            src={getAvatarUrl(post.user)}
            alt={post.user.name}
            onError={(event) => handleAvatarError(event, post.user)}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold hover:text-teal-600 transition-colors">
              {post.user.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              @{post.user.username} · {moment(post.createdAt).fromNow()}
            </p>
          </div>
        </Link>
        
        {post.user._id === user?._id && (
          <button
            onClick={handleDelete}
            className="text-gray-400 hover:text-red-600 transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>

      <Link to={`/post/${post._id}`}>
        <p className="mt-4 text-gray-700 dark:text-gray-300">{post.content}</p>
        
        {post.image && (
          <img
            src={post.image}
            alt="Post"
            className="mt-4 rounded-lg max-h-96 w-full object-cover"
          />
        )}
      </Link>

      <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 transition-colors ${
            likes.includes(user?._id)
              ? 'text-red-600'
              : 'text-gray-500 hover:text-red-600'
          }`}
        >
          <Heart className={`w-5 h-5 ${likes.includes(user?._id) ? 'fill-current' : ''}`} />
          <span>{likes.length} likes</span>
        </button>
        
        <Link to={`/post/${post._id}`} className="flex items-center space-x-2 text-gray-500 hover:text-teal-600 transition-colors">
          <MessageCircle className="w-5 h-5" />
          <span>Comments</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default PostCard;

