import React from "react";

import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';

function Student({ student }) {
  return (
    <div>
      <Paper elevation = {7} style={{width : "50%" , height : "50vh" , marginLeft : ""}} >
      <h2>Student Information</h2>
      <p>Name: {student.name}</p>
      <p>Department: {student.department}</p>
      <Button variant="contained">submit</Button>
      </Paper>
    </div>
  );
}

export default Student;