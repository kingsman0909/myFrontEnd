import React, {useState, useEffect}from 'react'
import './styles/Left-body.css';
import Logo from '../../components/images/logo.jpeg';
import { auth } from "../../firebase/Firebase";

const Left = () => {

  const [currentUser, setCurrentUser] = useState(null);
  
    useEffect(() => {
      const unsubscribe = auth.onAuthStateChanged(user => {
        setCurrentUser(user);
      });
      return unsubscribe;
    }, []);
  
  return (
    <div className='left'>
      <div className='User'>
        <img src={Logo}></img>
        <h3>{currentUser?.displayName || "Loading..."}</h3>
      </div>
      <div className='User Friends'>
        <img src={Logo}></img>
        <h3>Friends</h3>
      </div>
      <div className='User Churches'>
        <img src={Logo}></img>
        <h3>Churches</h3>
      </div>
      <div className='User Community'>
        <img src={Logo}></img>
        <h3>Community</h3>
      </div>
    </div>
  )
}

export default Left
