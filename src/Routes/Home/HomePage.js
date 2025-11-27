import React from 'react'
import '../../components/styles/Home.css';
import Body from './HomeBody';
import { useState } from 'react';
import Left from './Left.js';
import Right from './Right.js';


const HomePage = () => {
  return (
    <div>
      <section className='sec-body'>
        <div className='left-body'>
          <Left />
        </div>
        <Body />
        <div className='right-body'>
          <Right />
        </div>
      </section>
    </div>
  )
}

export default HomePage
