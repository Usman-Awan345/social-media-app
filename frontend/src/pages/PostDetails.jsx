// PostDetails page.
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import CommentBox from '../components/CommentBox';
import Loader from '../components/Loader';
import api from '../api/axios';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const { data } = await api.get(`/posts/${id}`);
      setPost(data);
    } catch (error) {
      console.error('Error fetching post');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!post) return <div className="text-center py-12">Post not found</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link to="/" className="inline-flex items-center space-x-2 text-teal-600 hover:text-teal-700 mb-6">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Feed</span>
        </Link>
        
        <PostCard post={post} onPostUpdate={fetchPost} />
        <CommentBox postId={id} />
      </motion.div>
    </div>
  );
};

export default PostDetails;
