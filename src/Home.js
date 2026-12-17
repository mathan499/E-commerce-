import React from 'react'
import { useState , useEffect } from 'react'
import './Login.css'
import axios from 'axios'

const Login = () => {
  
  const [name,setName] = useState("");
  const[pass,setPass] = useState("");
  const [data,setData] = useState([]);

  useEffect(()=>{
    axios.get("https://dummyjason.com/c/e2d7-5698-4370-bbf7")
    .then((res)=>{setData(res.data)})
  } ,[])

  console.log(data);

//  function check(){
//   {data.map((i)=>{
//     if(i.name == name && i.password == pass )
//     {

//     }
//   })}
//  }
  return (
    <div>
      <form className='container'>
        <input type='text' placeholder='UserName' className='name'></input> <br/><br/>
        <input type='password' placeholder='Password' className='pass'></input>
      </form>
    </div>
  )
}

export default Login

//https://dummyjason.com/c/e2d7-5698-4370-bbf7