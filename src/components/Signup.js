import React, { useState } from 'react';
import './styles/Signup.css';
import { auth } from "../firebase/Firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

const Signup = (props) => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");  // NEW
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    if (password !== confirm) {
      setError("Passwords don't match!");
      return;
    }

    try {
      // Create user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // Set username (displayName)
      await updateProfile(userCredential.user, {
        displayName: username
      });

      alert("✅ Account created successfully!");
      
      // Reset
      setEmail("");
      setUsername("");
      setPassword("");
      setConfirm("");
      setError("");

      // go to login
      props.login(true, 'login');

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className='signup'>
      <h3>Sign Up</h3>

      <input 
        type='text' 
        placeholder='Username' 
        value={username}
        onChange={(e) => setUsername(e.target.value)} 
      />

      <input 
        type='text' 
        placeholder='E-mail'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input 
        type='password' 
        placeholder='Password' 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input 
        type='password'
        placeholder='Confirm Password'
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <button onClick={handleSignup}>Sign Up</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <p>
        Already have an account? 
        <a style={{cursor: 'pointer'}} onClick={() => props.login(true, 'login')}>
          Login
        </a>
      </p>
    </div>
  );
};

export default Signup;
