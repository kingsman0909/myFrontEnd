import React from 'react'
import './styles/Login.css';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/Firebase";
import { Link } from "react-router-dom";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

  
  const Login = (props) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert('✅ Login successful!');
      props.logging();
      navigate("/Home", {replace: true});
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    
      <div className='login'>
        <h3>Login</h3>
        <input type='text' placeholder='Username' value={email} onChange={(e) => setEmail(e.target.value)}></input>
        <input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}></input>
        <button onClick={handleLogin}>Login</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <p>Doesn't have an account? <a style={{cursor: 'pointer'}} onClick={(e)=>{props.login(true, 'signup')}}>Sign up</a></p>
      </div>
    
  )
}

export default Login
