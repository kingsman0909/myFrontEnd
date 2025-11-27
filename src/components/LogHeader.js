import React from 'react'
import logo from './images/logo.jpeg';
import './styles/LogHeader.css';
import { FaHome, FaUserFriends, FaInfoCircle, FaChurch, FaUsers, FaEnvelope, FaBell, FaFacebookMessenger } from 'react-icons/fa';
import { FaCog, FaQuestionCircle, FaSignOutAlt } from 'react-icons/fa';
import {useState} from 'react';
import {auth} from "../firebase/Firebase";
import { useNavigate } from "react-router-dom";

const LogHeader = (props) => {

    const user = auth.currentUser;
    const navigate = useNavigate();
    

    const [profNav, setProfNav] = useState(false);

    const goProfile = () => {
        navigate("/profile");   // 👈 go to /profile route
        setProfNav(!profNav);
      };

      const goHome = () => {
        navigate("/");
      }
  return (
    <div className='h-wrapper'>
      <div className='logheader'>
        <div className='logh1'>
          <img className='loglogo' src={logo}></img>
          <input type='text' placeholder='Search Believer' />
        </div>
        <div className='logh2'>
            <div className='nav-icon' onClick={goHome}>
              <FaHome size={32}/> 
              <div className='nav-icon-ind'>Home</div>
            </div>
            <div className='nav-icon'>
              <FaUserFriends size={32} />
              <div className='nav-icon-ind'>Friends</div>
            </div>
            <div className='nav-icon'>
              <FaChurch size={32}/>
              <div className='nav-icon-ind'>Churches</div>
            </div>
            <div className='nav-icon'>
              <FaUsers size={32}/>
              <div className='nav-icon-ind'>Groups</div>
            </div>
        </div>
        <div className='logh3'>
          <FaBell className='logicon' size={32}/>
          <FaFacebookMessenger className='logicon' size={32}/>
          <div className='logprofile'>
              <img className='loglogo' onClick={()=>setProfNav(!profNav)} src={logo}/>
              {profNav && 
              <div className='logprofile-nav'>
                  <div className='logprof-name' onClick={goProfile}>
                      <img src={logo}></img>
                      <h2>{user?.displayName || "Loading..."}</h2>
                  </div>
                  <hr />
                  <div className='logsettings'>
                      <FaCog className='logicon' style={{color: 'white'}}/>
                      <h3>Settings & Privacy</h3>
                  </div>
                  <div className='logHelp'>
                      <FaQuestionCircle className='logicon' style={{color: 'white'}}/>
                      <h3>Help & Support</h3>
                  </div>
                  <div className='logLogout'>
                      <FaSignOutAlt className='logicon' style={{color: 'white'}}/>
                      <h3 onClick={()=>props.logout()}>Log Out</h3>
                  </div>
              </div>
              }
              
          </div>
        </div>
      </div>
      <div className='mobile-header'>
            <div className='nav-icon'>
              <FaHome size={32}/> 
              <div className='nav-icon-ind'>Home</div>
            </div>
            <div className='nav-icon'>
              <FaUserFriends size={32} />
              <div className='nav-icon-ind'>Friends</div>
            </div>
            <div className='nav-icon'>
              <FaChurch size={32}/>
              <div className='nav-icon-ind'>Churches</div>
            </div>
            <div className='nav-icon'>
              <FaUsers size={32}/>
              <div className='nav-icon-ind'>Groups</div>
            </div>
      </div>
    </div>
  )
}

export default LogHeader
