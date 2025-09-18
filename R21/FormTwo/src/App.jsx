import { useState } from 'react';
import './App.css'
function App(){
  const [username, setUsername]= useState("");
  const [password, setPassword]= useState("");
  const handleSubmit = (ele)=>{
    ele.preventDefault();
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const validemail = regex.test(username);
    if(!validemail){
      alert("Invalid Email");
    }
    else if(username && password){
      alert("Login Sccussfull")
    }else{
      alert("Enter username and password")
    }
  }
  return(
    <>
    <div className="formBox">
      <form>
        <div className="usernameBox">
          <label htmlFor="username">Username: </label>
           <input type="text" name="username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
        </div>
        <div className="passwordBox">
          <label htmlFor="password">Password: </label>
          <input type="password" name="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <div className="submitBox">
          <button onClick={handleSubmit}>Log in</button>
          </div>
      </form>
    </div>
    </>
  );
}
export default App;