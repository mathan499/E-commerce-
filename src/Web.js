import React from 'react'
import './Web.css'

import { Button } from '@mui/material';
import Select from '@mui/material/Select';


function Web() {
  return (
    <div >
        <form>

        <h1 class="title">Registration Form</h1>

        Student name <input type='text' placeholder='First Name'/>  
        <input type='text' placeholder ='Last Name'/><br></br><br></br><br></br>
       
        <label >Gender </label>
        <select>  
         <option value="" disabled selected>Please Select</option>
         <option value="male">Male</option>
         <option value="female">Female</option>
         <option value="other">Other</option>
        </select><br></br><br></br><br></br>

        Email <input type="email" placeholder ="Enter your email"></input><br></br><br></br><br></br>

        <label for="dob">Date of Birth: </label>
        <input type="date" /><br></br><br></br><br></br>

        <label for="mobile">Mobile no : </label>
        <input type="tel"  value="+91" size="3" readonly/>
        <input type="tel"  pattern="[0-9]{10}" maxlength="10" required/><br></br><br></br><br></br>


        <label for ="dept" >Course: </label>
        <select>  
        <option value="checkbox">--SELECET YOUR COURSE--</option>
        <option value="male">CSE</option>
        <option value="female">IT</option>
        <option value="other">AIDS</option>
        <option value="other">AIML</option>
        <option value="other">ECE</option>
        <option value="other">CIVIL</option>
        <option value="other">CYBERSECURITY</option>
        <option value="other">CSBS</option>
        </select><br></br><br></br><br></br>

            <Button variant="contained">submit</Button>
      

     </form>
    </div>
  )
}

export default Web


// import {React,useState } from 'react';
// import {
//   Container,
//   Paper,
//   Typography,
//   TextField,
//   MenuItem,
//   Button,
//   Box,
//   InputAdornment
// } from '@mui/material';

// function Web() {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     gender: '',
//     email: '',
//     dob: '',
//     mobile: '',
//     course: ''
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Submitted Data:', formData);
//     alert('Registration Submitted Successfully!');
//   };

//   return (
//     <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
//       <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
//         <Typography variant="h4" component="h1" align="center" gutterBottom>
//           Registration Form
//         </Typography>

//         <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 2 }}>
          
//           {/* Student Name */}
//           <Box sx={{ display: 'flex', gap: 2 }}>
//             <TextField
//               fullWidth
//               label="First Name"
//               name="firstName"
//               value={formData.firstName}
//               onChange={handleChange}
//               required
//             />
//             <TextField
//               fullWidth
//               label="Last Name"
//               name="lastName"
//               value={formData.lastName}
//               onChange={handleChange}
//               required
//             />
//           </Box>

//           {/* Gender Dropdown */}
//           <TextField
//             select
//             fullWidth
//             label="Gender"
//             name="gender"
//             value={formData.gender}
//             onChange={handleChange}
//             required
//           >
//             <MenuItem value="male">Male</MenuItem>
//             <MenuItem value="female">Female</MenuItem>
//             <MenuItem value="other">Other</MenuItem>
//           </TextField>

//           {/* Email */}
//           <TextField
//             fullWidth
//             type="email"
//             label="Email"
//             name="email"
//             placeholder="Enter your email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />

//           {/* Date of Birth */}
//           <TextField
//             fullWidth
//             type="date"
//             label="Date of Birth"
//             name="dob"
//             value={formData.dob}
//             onChange={handleChange}
//             InputLabelProps={{ shrink: true }}
//             required
//           />

//           {/* Mobile Number with +91 Prefix */}
//           <TextField
//             fullWidth
//             type="tel"
//             label="Mobile No"
//             name="mobile"
//             value={formData.mobile}
//             onChange={handleChange}
//             inputProps={{ maxLength: 10, pattern: '[0-9]{10}' }}
//             InputProps={{
//               startAdornment: <InputAdornment position="start">+91</InputAdornment>,
//             }}
//             required
//           />

//           {/* Course Dropdown */}
//           <TextField
//             select
//             fullWidth
//             label="Course"
//             name="course"
//             value={formData.course}
//             onChange={handleChange}
//             required
//           >
//             <MenuItem value="CSE">CSE</MenuItem>
//             <MenuItem value="IT">IT</MenuItem>
//             <MenuItem value="AIDS">AIDS</MenuItem>
//             <MenuItem value="AIML">AIML</MenuItem>
//             <MenuItem value="ECE">ECE</MenuItem>
//             <MenuItem value="CIVIL">CIVIL</MenuItem>
//             <MenuItem value="CYBERSECURITY">CYBERSECURITY</MenuItem>
//             <MenuItem value="CSBS">CSBS</MenuItem>
//           </TextField>

//           {/* Submit Button */}
//           <Button type="submit" variant="contained" size="large" sx={{ mt: 1 }}>
//             Submit
//           </Button>
          
//         </Box>
//       </Paper>
//     </Container>
//   );
// }

// export default Web;
