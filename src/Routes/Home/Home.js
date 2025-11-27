import React from 'react'
import Header from '../../components/LogHeader';
import '../../components/styles/Home.css';
import { useState } from 'react';
import HomePage from './HomePage.js';

const Home = (props) => {
 
  return (
    <div className='main-body'>
      <Header logout = {props.logout}/>
      <HomePage />
    </div>
  )
}

export default Home
