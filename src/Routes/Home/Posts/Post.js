import React, {useState, useEffect}from 'react'
import '../styles/HomeBody.css';
import { FaHeart, FaRegCommentDots, FaShare } from "react-icons/fa";
import {auth} from "../../../firebase/Firebase";

const formatTime = (time) => {
  if (!time) return "";
  const date = new Date(time);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000); // seconds

  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return date.toLocaleDateString();
};


const Post = (props) => {

  return (
    <div className='post'>
              <div className='post-top'>
                <div className='top-left'>
                  <img src={props.post.image}></img>
                  <div className='post-name'>
                    <h5>{props.post.name}</h5>
                    <p>{formatTime(props.post.time)} · {props.post.privacy}</p>
                  </div>
                </div>
                <div className='top-right'>
                  <h2>...</h2>
                </div>
              </div>

              <div className='description'>
                <p style={{color: 'lightgray', fontSize: '20px', marginBottom: '10px'}}>{props.post.content}</p>
              </div>

              <div className='post-body'>
                <div className='post-content'>
                  <img src={props.post.image} />
                </div>  
                
              </div>

              <div className='post-footer'>
                <div className='post-react'>
                  <FaHeart className='react-icon' size={32}/>
                  <FaRegCommentDots className='react-icon' size={32}/>
                  <FaShare className='react-icon' size={32}/>
                </div>
                <div className='post-comment'>
                  <img src={props.post.image} />
                  <input type='text' placeholder='write a comment'></input>
                </div>
              </div>
            </div>
  )
}

export default Post
