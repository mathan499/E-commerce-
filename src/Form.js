import {React,useState,useEffect} from 'react'
import TextField from '@mui/material/TextField';

import Paper from '@mui/material/Paper';

import Button from '@mui/material/Button';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const Form = () => {
  const [name,setname]=useState("");
  const[pass,setpass]=useState("");
  const [data,setdata]=useState([]);

  return (
   <>
   
    <Paper elevation={0} />
      <Paper />
      <Paper elevation={3} />
      
    <LockOutlinedIcon> </LockOutlinedIcon>
    <div>
    <TextField  variant="outlined" /><br/><br/>
  
    <TextField  variant="outlined" /><br/><br/>
    </div>

    <Button variant="contained">submit</Button>
    
    </>  

    
    
  )
}

export default Form
