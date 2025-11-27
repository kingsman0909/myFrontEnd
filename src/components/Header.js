import React from 'react'
import logo from './images/logo.jpeg';
import './styles/Header.css';
import { FaBars } from 'react-icons/fa';
import { useState } from 'react';

const Header = (props) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='header'>
      <div className='left'>
        <div className='h-side1'>
          <img src={logo}></img>
          <ul className={menuOpen ? 'Open':''}>
              <li>Home</li>
              <li>About</li>
              <li>Churches</li>
              <li>Community</li>
              <li>contact</li>
          </ul>
          <div className='hamburger' onClick={() => setMenuOpen(!menuOpen)}>
            <FaBars size={25} />
          </div>
        </div>
      </div>
      <div className='h-side2'>
        {props.logged && <button onClick={()=>{props.login(props.value, 'login')}}>Log in</button>}
        {props.logged && <button onClick={()=>{props.login(props.value, 'signup')}}>Sign up</button>}
      </div>
    </div>
  )
}

export default Header
