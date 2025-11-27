import HomePage from './Routes/Home/Home';
import { Routes, Route, Navigate } from "react-router-dom";
import React, {useState} from 'react';
import LoginPage from './components/LoginPage';
import Profile from './Routes/Home/Profile';

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const logged = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

// Function to log out
  const logOut = () => {
    setIsLoggedIn(false);
    localStorage.setItem("isLoggedIn", "false");
  };

  
  return (
    <>
        <Routes>
          <Route path='/' element={isLoggedIn ? <Navigate to="/Home" replace/> : <LoginPage loggingIn = {logged}/>} />
          <Route path='/Home' element={isLoggedIn ? <HomePage logout = {logOut}/> : <Navigate to="/" replace/>} />
          <Route 
              path="/profile" 
              element={isLoggedIn ? <Profile logout = {logOut}/> : <Navigate to="/" replace/>} 
          />

        </Routes>
    </>
  );
}

export default App;
