import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/CreatePost.css';
import {auth} from "../../../firebase/Firebase";



const CreatePost = (props) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    privacy: 'Public',
    content: '',
    image: ''
  });

  

  const [loading, setLoading] = useState(false); // 🟢 New: loading indicator

  useEffect(() => {
    const user = auth.currentUser;
    if (user) setCurrentUser(user);
  }, []);

  // Update text/selection fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Submit to backend (PHP + XAMPP)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      alert('User not logged in!');
      return;
    }

    const data = new FormData();
    data.append('userId', currentUser.uid); // 🔹 Use Firebase UID
    data.append("name", auth.currentUser.displayName);
    data.append('content', formData.content);
    data.append('privacy', formData.privacy);
    if (formData.image) data.append('image', formData.image);

    try {
      setLoading(true);
      await axios.post(
        "https://faithbook-backend.onrender.com/api/posts",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert('✅ Post created successfully!');

      // Refresh parent feed
      if (props.onPostCreated) props.onPostCreated();

      // Reset form
      setFormData({ privacy: 'Public', content: '', image: '' });

      // Close create window
      props.set(false);
    } catch (err) {
      console.error('❌ Error creating post:', err);
      alert('Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle display toggle
  const [display, setDisplay] = useState(true);
  const setter = (val) => {
    setDisplay(val);
    props.set(val);
  };

  return (
    <div className="createPost" style={display ? { display: 'flex' } : { display: 'none' }}>
      <h1 className='x1' onClick={() => setter(!display)}>/</h1>
      <h1 className='x2' onClick={() => setter(!display)}>\</h1>
      <h3>Create Post</h3>

      <form onSubmit={handleSubmit}>

        <select 
          name="privacy" 
          value={formData.privacy}
          onChange={handleChange}
        >
          <option value="Public">Public</option>
          <option value="Friends">Friends</option>
          <option value="Private">Private</option>
        </select>

        <textarea 
          name="content" 
          placeholder="What's on your mind?"
          value={formData.content}
          onChange={handleChange}
          required
        ></textarea>

        <input 
          type="file"
          name="image"
          accept="image/*"
          onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Posting...' : 'Post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
