import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
//import { userContext } from './UserContext';

function Login() {
    
    const [userName, setUserName] = useState('');
    const [password, setPassword] =useState('');
//    const {isLogged,setIsLogged} = useContext(userContext);
const navigation = useNavigate();
useEffect(()=>{
    if(isLogged){
       navigation('/home');
    }
},[])

const handleLogin = (e) =>{
    e.preventDefault();
    if(userName=='admin' && password=='1234'){
         navigation('/home');
         setIsLogged(true);
    }else{
        alert("uaeName and Password Not Valid");
        setPassword(' ');
    }
}
  return (
    <>
    <form>
        <input type="text" placeholder='Enter your name' onChange={(e)=>setUserName(e.target.value)}/>
        <input type="password" placeholder='Enter your password' onChange={(e)=>setPassword(e.target.value)}/>
        <button onClick={handleLogin}>Login</button>
    </form>
    </>
  );
}

export default Login