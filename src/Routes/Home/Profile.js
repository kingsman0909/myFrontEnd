import React, { useEffect, useState, useRef } from 'react';
import Header from '../../components/LogHeader';
import Img from '../../components/images/background.jpeg';
import styles from './styles/Profile.module.css';
import Post from './Posts/Post';

const Profile = (props) => {
  const leftRef = useRef(null);
  const [posts, setPosts] = useState([]);
  

  //This use effect is for the left side of the profile tab
  //ginawa ko is kinuha ko height ng left container na naka fit-content tapos 0 - leftheigh
  //para makakuha ko ng negative top position sticky so bale ung pwesto ng left
  //magiging invisible habang nag s-scroll ako kasi pataas ng pataas kaya nag add ako ng view height
  // para naka stick siya sa dulo ng left container 
  useEffect(() => {
  if (leftRef.current) {
    const leftHeight = leftRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const height = viewportHeight - leftHeight - 200; // corrected calculation

    if(leftHeight < viewportHeight - 200){
      leftRef.current.style.top = 0;
    }
    else{
      leftRef.current.style.top = `${height}px`;
    }
    // use .current
  }
}, []);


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
    <>
    <Header logout = {props.logout}/>
    <div className={styles.profile}>
      <div className={styles['content-wrapper']}>
        <div className={styles['prof-content']}>
              <div className={styles.section1}>
                <div className={styles['cover-photo']}>
                  <button>Add cover photo</button>
                </div>
                <div className={styles['cover-bottom']}>
                  <div className={styles.side1}>
                    
                    <img src={Img}></img>
                    
                    <div className={styles['prof-detail']}>
                      <h1>Name</h1>
                      <p>2.1k followers - 465 following</p>
                    </div>
                  </div>
                  <div className={styles.side2}>
                    <button>Edit Proifle</button>
                    <button>Add Story</button>
                  </div>
                </div>
                <hr></hr>
                <div className={styles.navigator}>
                  <div className={styles.posts}>
                    <p>Posts</p>
                  </div>
                  <div className={styles.about}>
                    <p>About</p>
                  </div>
                  <div className={styles.photos}>
                    <p>Photos</p>
                  </div>
                  <div className={styles.groups}>
                    <p>Groups</p>
                  </div>
                </div>
              </div>

              <div className={styles.section2}>
                <div className={styles.left} ref={leftRef}>
                  <h1>Intro</h1>
                  <p>Bike Bike Bike Ratio: 48/13</p>
                  <button>Edit Bio</button>     
                </div>
                <div className={styles.right}>
                  <h1>Posts</h1>
                  <hr></hr>
                  <div className={styles.postList}>
                    {posts.length > 0 ? (
                      posts.map(post => <Post key={post.id} post={post}/>)
                    ) : (
                      <p>No posts yet...</p>
                    )}
                  </div>
                </div>
              </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Profile
