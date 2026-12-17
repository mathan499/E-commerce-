import EmployeeSkills from "./EmployeeSkills";
import FormControl from '@mui/material/FormControl';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Badge from '@mui/material/Badge';

function EmployeeCard({ employee }) {
  return (
    <div>
      <Badge
         badgeContent={}
         color="secondary">
      <Paper elevation = {6} style={{width : "50%" , height : "50vh" , marginLeft : ""}} >
      <h2>Employee Details</h2>
      <p>Name: {employee.name}</p>
      <p>Role: {employee.role}</p>
      <p>Salary: ₹{employee.salary}</p>
      <Button variant="contained">Submit</Button>
      
        
       </Paper>  
      </Badge>
      
     
    </div>
  );
}

export default EmployeeCard;