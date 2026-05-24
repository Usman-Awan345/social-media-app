// Home page.
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import PostCard from '../components/PostCard';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';
import api from '../api/axios';
import { Image, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Home = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchPosts();
    fetchSuggestions();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data } = await api.get('/posts');
      setPosts(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error loading posts');
    } finally {
      setLoading(false);
    }
  };

  const fetchSuggestions = async () => {
    try {
      const { data } = await api.get('/users/suggestions');
      setSuggestions(data);
    } catch (error) {
      console.error('Error loading suggestions');
      setSuggestions([]);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!content.trim() && !image) {
      toast.error('Please add some content or an image');
      return;
    }

    setCreating(true);
    try {
      const { data } = await api.post('/posts', { content, image });
      setPosts([data, ...posts]);
      setContent('');
      setImage('');
      setImagePreview('');
      toast.success('Post created successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error creating post');
    } finally {
      setCreating(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar */}
        <div className="lg:col-span-3">
          <Sidebar />
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-6">
          {/* Create Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 mb-6"
          >
            <form onSubmit={handleCreatePost}>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your mind?"
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-700 resize-none"
              />
              
              {imagePreview && (
                <div className="relative mt-3">
                  <img src={imagePreview} alt="Preview" className="max-h-48 rounded-lg" />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview('');
                      setImage('');
                    }}
                    className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                  >
                    ×
                  </button>
                </div>
              )}
              
              <div className="flex justify-between items-center mt-4">
                <label className="cursor-pointer text-teal-600 hover:text-teal-700">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <Image className="w-6 h-6" />
                </label>
                
                <button
                  type="submit"
                  disabled={creating}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>{creating ? 'Posting...' : 'Post'}</span>
                </button>
              </div>
            </form>
          </motion.div>

          {/* Posts */}
          {posts.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <p className="text-gray-500">No posts yet. Be the first to post!</p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard key={post._id} post={post} onPostUpdate={fetchPosts} />
            ))
          )}
        </div>

        {/* Right Sidebar - Suggestions */}
        <div className="lg:col-span-3">
          <div className="glass-card p-6 sticky top-20">
            <h3 className="font-bold text-lg mb-4">Suggested for you</h3>
            {suggestions.length === 0 ? (
              <p className="text-gray-500 text-sm">No suggestions available</p>
            ) : (
              <div className="space-y-3">
                {suggestions.map((suggestedUser) => (
                  <UserCard key={suggestedUser._id} user={suggestedUser} onFollowChange={fetchSuggestions} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
