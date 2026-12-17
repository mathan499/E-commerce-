
import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import EmailIcon from '@mui/icons-material/Email';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';


function Registration() {

    const [name,setName] = useState({name:'',email:'',phoneNumber:'',dob:'',precentage:'',cutoff:'',address:''})
    const handleChange = (e) =>{
      setName({...name,[e.target.name]:e.target.value})
    }

    const addItem = () =>{
    
        axios.post("http://localhost:5000/add",name)
        
    }

     return (
    <>
    <Paper elevation = {24} style={{width : "30%" , height : "100%" , marginLeft : "25%" , marginTop : "10%", marginBottom : "10%" , padding : "10px" , borderRadius : "10px" , backgroundColor : "grey"}} >
        <h1>Student Registration Form</h1>

        <p>Student Name</p>
          <input onChange={handleChange} name="name1" placeholder='First Name'/> <>  </>
          <input onChange={handleChange} name="name2" placeholder='Last Name'/><br/>

         <p>Date of Birth</p>
          <input onChange={handleChange}name="dob" placeholder='DD/MM/YYYY' /> <CalendarMonthIcon/> <br/>

          <p>Gender</p>
          <input onChange={handleChange}name="gender" placeholder='Male / Female / others'/><br/>

          <p>Address  <LocationPinIcon/></p>
          <input onChange={handleChange}name="addressCity" placeholder='City'/> <>    </>
          <input onChange={handleChange}name="addressDistrict" placeholder='District'/> <>    </>
            <input onChange={handleChange}name="addressState" placeholder='State'/><br/>

            <p>Email <EmailIcon/></p>
          <input onChange={handleChange}name="email" placeholder='Enter Your Email'/> <br/>

            <p>Phone Number <ContactPhoneIcon/> </p>
          <input onChange={handleChange}name="phoneNumber" placeholder='YOUR PHONENUMBER'/><br/>

          <p>Degree Level</p>
          <input onChange={handleChange}name="degreeLevel" placeholder='UG/ PG'/><br/>
          
          <p>12th Details</p>
          <input onChange={handleChange}name="totalmarks" placeholder='TOTAL MARKS'/> <>  </>
          <input onChange={handleChange}name="precentage" placeholder='PRECENTAGE'/> <>  </>
          <input onChange={handleChange}name="cutoff" placeholder='CUTOFF'/><br/>

          <br/>
          
          <button onClick={addItem} style = {{variant: 'contained', borderRadius: '10px', padding: '10px 20px', cursor: 'pointer' , marginLeft: '30%'}}>SUBMIT</button> 
          </Paper>
    </>
  )
}

export default Registration