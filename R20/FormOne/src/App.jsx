import { useState } from 'react';
import './App.css'
function App(){
 const [username, setUsername] = useState("");
 const [password, setPassword] = useState("");
  const handleSubmit = (ele)=>{
  ele.preventDefault();
  let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validEmail = regex.test(username);
  if (!validEmail){
    alert("Invalid Email");
  }
  else if (username && password){
    alert("Login Successful");
  }else{
    alert("Enter username and password");
  }
} 
const handleUserName = (e)=>{
  setUsername(e)
}
const handleUserPassword = (e)=>{
  setPassword(e)
}
  return(
    <>
    <div className="formBox">
      <form>
        <div className="usernameBox">
          <label htmlFor="username">Username: </label>
          <input type="text" name="username" value={username} onChange={(e)=>handleUserName(e.target.value)}/>
        </div>
        <div className="passeordBox">
          <label htmlFor="password">password: </label>
          <input type="password" name="password" value={password} onChange={(e)=>handleUserPassword(e.target.value)}/>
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