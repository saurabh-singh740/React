import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";

function Register() {
  function handleRegister(event) {
    event.preventDefault();
    console.log("hello world");
  }
  function increasingage(e){
    e.preventDefault()
    setAge(age+1)
    
    
  }
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const[age,setAge]=useState(15);


  useEffect(()=>{
    console.log("age is:",age);
    
    
  },[age])

  

  return (
    <form>
      <div>
        <h1>{age}</h1>
        
        <input
          type="email"
          placeholder="enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></input>

        <input
          type="password"
          placeholder="enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></input>
        <button onClick={handleRegister}>submit</button>
        
      </div>
      <button onClick={increasingage}>age increasing</button>
      {/* <Link to="/contact" >this is my contact page</Link> */}
      <Navigate to="/contact" replace={false}> contact page</Navigate>
    </form>
    
  );
}

export default Register;
