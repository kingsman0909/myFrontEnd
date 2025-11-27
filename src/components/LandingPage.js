import React from 'react'
import bg from './images/background.jpeg';
import './styles/Main.css';
import Login from './Login';
import Signup from './Signup';

const LandingPage = (props) => {
  var showLogin = (props.activeCard === 'login');
  var showSignup = (props.activeCard === 'signup');
  return (
    <main>
        <div className='b-side1' style={props.active ? {filter: 'blur(6px)', transition: 'all 0.3s ease-in-out', pointerEvents: 'none'}: {}}>
          <h1>Welcome to FaithBook</h1>
          <h1>Join a global network of believers. Share your walk with Christ.</h1>
          <div className='CTA'>
            <img src={bg}></img>
            <div className='CTA-tag'>
              <button>Join the Community</button>
              <button>Explore Churches</button>
            </div>
          </div>
        </div>
        {showLogin && <Login login = {props.login} logging = {props.loggingIn}/>}
        {showSignup && <Signup login = {props.login}/>}

        <div className='b-side2' style={props.active ? {filter: 'blur(6px)', transition: 'all 0.3s ease-in-out', pointerEvents: 'none'}: {}}>
          <div className='panel1'>
            <div className='box1'>
              <h2>🕊️ Create or join a Church Group</h2>
              <h3>Build a spiritual home for your local or online ministry.</h3>
            </div>
            <div className='box2'>
              <h2>💬 Share & Reflect</h2>
              <h3>Post devotions, testimonies, and insights.</h3>
            </div>
          </div>

          <div className='panel2'>
            <div className='box3'>
              <h2>🙏 Pray & Support</h2>
              <h3>React, comment, and pray for others in need.</h3>
            </div>
            <div className='box4'>
              <h2>💌 Message Fellow Believers</h2>
              <h3>One-on-one or group chats centered on faith.</h3>
            </div>
          </div>
        </div>
      </main>
  )
}

export default LandingPage
