import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Camera, Save } from 'lucide-react';
import { getAvatarUrl, handleAvatarError } from '../utils/avatar';

const EditProfile = () => {
  const { user, fetchUser } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    bio: user?.bio || '',
  });
  const [avatarPreview, setAvatarPreview] = useState(getAvatarUrl(user));
  const [coverPreview, setCoverPreview] = useState(user?.coverImage);
  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      if (type === 'avatar') {
        setAvatarPreview(reader.result);
      } else {
        setCoverPreview(reader.result);
      }
      
      if (type === 'avatar') setUploadingAvatar(true);
      else setUploadingCover(true);
      
      try {
        await api.put('/users/profile', {
          ...formData,
          [type]: reader.result,
        });
        toast.success(`${type === 'avatar' ? 'Avatar' : 'Cover image'} updated`);
        await fetchUser();
      } catch (error) {
        toast.error('Error uploading image');
      } finally {
        if (type === 'avatar') setUploadingAvatar(false);
        else setUploadingCover(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put('/users/profile', formData);
      toast.success('Profile updated successfully');
      await fetchUser();
      navigate(`/profile/${formData.username}`);
    } catch (error) {
      toast.error('Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8"
      >
        <h1 className="text-2xl font-bold mb-6">Edit Profile</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">Profile Picture</label>
            <div className="relative inline-block">
              <img
                src={avatarPreview}
                alt="Avatar"
                onError={(event) => handleAvatarError(event, user)}
                className="w-24 h-24 rounded-full object-cover border-2 border-teal-500"
              />
              <label className="absolute bottom-0 right-0 p-1 bg-teal-600 rounded-full cursor-pointer hover:bg-teal-700">
                <Camera className="w-4 h-4 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'avatar')}
                  className="hidden"
                  disabled={uploadingAvatar}
                />
              </label>
            </div>
            {uploadingAvatar && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">Cover Image</label>
            <div className="relative">
              {coverPreview && (
                <img
                  src={coverPreview}
                  alt="Cover"
                  className="w-full h-32 object-cover rounded-lg"
                />
              )}
              <label className="absolute top-2 right-2 p-1 bg-teal-600 rounded-full cursor-pointer hover:bg-teal-700">
                <Camera className="w-4 h-4 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'coverImage')}
                  className="hidden"
                  disabled={uploadingCover}
                />
              </label>
            </div>
            {uploadingCover && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              className="input-field resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>

          {/* Buttons */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center space-x-2"
            >
              <Save className="w-5 h-5" />
              <span>{loading ? 'Saving...' : 'Save Changes'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default EditProfile;

