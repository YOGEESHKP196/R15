import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import About from './components/About';
import ContactUs from './components/ContactUs';
import Nav from './components/Nav';
import React, { useState } from 'react';
//import UserContext from './components/UserContext';
function App(){
  //const [isLogged, setIsLogged] = userContext('')
  return(
  <BrowserRouter>
// <UserContext.provider value={{isLogged, setIsLogged}}>
    <Nav/>
      <Routes>
        
        <Route path="/home" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/ContactUs" element={<ContactUs/>}/>
        
      </Routes>
// </UserContext.provider>
    
  </BrowserRouter>
  );
}
export default App;