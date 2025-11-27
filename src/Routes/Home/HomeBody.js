import React, { useEffect, useState } from 'react';
import './styles/HomeBody.css';
import { FaPhotoVideo, FaPrayingHands } from 'react-icons/fa';
import { MdVideoLibrary } from 'react-icons/md';
import logo from '../../components/images/logo.jpeg';
import Post from './Posts/Post';
import Create from './Posts/CreatePost';

const HomeBody = () => {
  const [display, setDisplay] = useState(false);
  const [posts, setPosts] = useState([]);

  // 🟢 Function to load posts
  const fetchPosts = () => {
    fetch("https://faithbook-backend.onrender.com/api/posts")
      .then(res => res.json())
      .then(data => {
        setPosts(data);
      })
      .catch(err => console.error('Error fetching posts:', err));
  };

  // 🟡 Run on page load
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className='home-b-container'>
      {display && (
        <Create
          set={setDisplay}
          onPostCreated={fetchPosts} // 🟢 Pass reload function here
        />
      )}
      <div className='home-b-scroller'>
        <div className='home-header'>
          <img src={logo} alt="logo" />
          <button
            style={{ backgroundColor: 'gray', color: 'lightgray' }}
            onClick={() => setDisplay(!display)}
          >
            What are your thoughts today?
          </button>
        </div>
        <hr />
        <div className='post-icons'>
          <div className='photo-icon' onClick={() => display ? null : setDisplay(!display)}>
            <FaPhotoVideo size={40} style={{ color: 'green' }}/>
            <h5>Photos</h5>
          </div>
          <div className='prayer-icon' onClick={() => display ? null : setDisplay(!display)}>
            <FaPrayingHands size={40} style={{ color: 'blue' }}/>
            <h5>Prayer Request</h5>
          </div>
          <div className='video-icon' onClick={() => display ? null : setDisplay(!display)}>
            <MdVideoLibrary size={40} style={{ color: 'red' }}/>
            <h5>Video</h5>
          </div>
        </div>

        <div className='post-section'>
          {posts.length > 0 ? (
            posts.map(post => <Post key={post.id} post={post}/>)
          ) : (
            <p>No posts yet...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeBody;
