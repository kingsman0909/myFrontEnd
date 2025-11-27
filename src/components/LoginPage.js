import React from 'react'
import {useState} from 'react';
import Header from './Header';
import Footer from './Footer';
import Main from './LandingPage';
import { useLocation } from "react-router-dom";
import './styles/LoginPage.css';

const LoginPage = (props) => {
    const location = useLocation();
    const isLandingPage = location.pathname === "/";
    const [log, setLog] = useState(false);
    const [logCard, setLogCard] = useState(null);
    

      const login = (value, name, logged) => {
        if(logCard === name){
        setLogCard(null);
        setLog(false);
        }
        else{
        setLogCard(name);
        setLog(true);
        }
    }
  return (
    <div className='loginPage'>
      <Header login = {login} value={log} logged = {isLandingPage}/>
        <Main active={log} activeCard={logCard} login={login} loggingIn = {props.loggingIn}/>
      <Footer/>
    </div>
  )
}

export default LoginPage
