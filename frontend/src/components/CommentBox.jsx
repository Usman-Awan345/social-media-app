// CommentBox component.
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import moment from 'moment';
import { getAvatarUrl, handleAvatarError } from '../utils/avatar';

const CommentBox = ({ postId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const { data } = await api.get(`/comments/${postId}`);
      setComments(data);
    } catch (error) {
      toast.error('Error loading comments');
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const { data } = await api.post(`/comments/${postId}`, { text: newComment });
      setComments([data, ...comments]);
      setNewComment('');
      toast.success('Comment added');
    } catch (error) {
      toast.error('Error adding comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`);
      setComments(comments.filter(c => c._id !== commentId));
      toast.success('Comment deleted');
    } catch (error) {
      toast.error('Error deleting comment');
    }
  };

  if (loading) {
    return <div className="text-center py-4">Loading comments...</div>;
  }

  return (
    <div className="mt-6">
      <form onSubmit={handleAddComment} className="flex space-x-3 mb-6">
        <img
          src={getAvatarUrl(user)}
          alt={user?.name}
          onError={(event) => handleAvatarError(event, user)}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1 flex space-x-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 px-4 py-2 rounded-full border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            type="submit"
            className="p-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment, index) => (
            <motion.div
              key={comment._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex space-x-3"
            >
              <Link to={`/profile/${comment.user.username}`}>
                <img
                  src={getAvatarUrl(comment.user)}
                  alt={comment.user.name}
                  onError={(event) => handleAvatarError(event, comment.user)}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </Link>
              <div className="flex-1 bg-gray-50 dark:bg-slate-700 rounded-xl p-3">
                <div className="flex justify-between items-start">
                  <Link to={`/profile/${comment.user.username}`}>
                    <h4 className="font-semibold hover:text-teal-600 transition-colors">
                      {comment.user.name}
                    </h4>
                  </Link>
                  {comment.user._id === user?._id && (
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{comment.text}</p>
                <p className="text-xs text-gray-400 mt-2">{moment(comment.createdAt).fromNow()}</p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentBox;

