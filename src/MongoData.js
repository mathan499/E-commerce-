import {useState,React} from 'react'
import axios from 'axios'
import {Button, } from '@mui/material'
import { useEffect } from 'react';

const MongoData = () => {
    const [user,setUser] = useState({stud_id:"",name:"",email:"",pass:""});
    const [userData,setUserData] = useState([])
    useEffect(()=>{
      axios.get('http://localhost:5000/add')
      .then(res => setUserData(res.data))
      .catch((err)=>{
        console.log(err.message)
      })
      sessionStorage

    },[])
    console.log(userData[0])

    const checkLogin = () => {
      if (userData[0].pass == 1234)  {
        console.log("sucess")
      } 
      else{
        console.log("error pass")
      }
    }   
          // const [user2,setUser2] = useState({name:"",email:"",pass:""})


    const handleChange = (e) => {
     setUser({...user,[e.target.name]:e.target.value})
     console.log(user)
    }
    // const handleChangeDup= (e) => {
    //  setUser2({...user2,[e.target.name]:e.target.value})
    // }

    const addItem = async () => {
      // const combinedData = [user1,user2];
      // console.log("sending:",combinedData);



      const res=await axios.post("http://localhost:5000/add",user)
      

    }
    


    

   
  return (
    <>
    <div>
       ID: <input type="number" onChange={handleChange} name="stud_id"/>
       name : <input onChange={handleChange} name="name"/>
       email : <input onChange={handleChange} name="email"/>
        password:<input onChange={handleChange} name="pass"/> 
        Status:<input type="text" onChange={handleChange} name="status"/>
     
    </div>
      
         
        <Button onClick={checkLogin}>POST</Button>
        {/* <Button onClick={addNew}>POST</Button>
        <Button onClick={addOne}>POST</Button> */}
        
    </>
  )
}

export default MongoData
