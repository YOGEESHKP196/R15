import { useState } from 'react';
import './App.css'
function App(){
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleChange = (ele)=>{
    ele.preventDefault();
    if (username && password){
      alert("Login Successful");
    }else{
      alert("Enter username and password");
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
          <button onClick={handleChange}>Log in</button>
        </div>
      </form>
    </div>
    </>
  )
}
export default App;