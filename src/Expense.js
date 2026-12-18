// import React from 'react'
// import { useState } from 'react'
// import axios from 'axios'

// const Expense = () => {
//     const [track,setTrack] = useState ({Id:"",name:"",category:"",price:"" })


//     const Data =() =>{
//         axios.put("http://localhost:5000/add",track)
//     }

//     const handleChange =(e) => {
//         setTrack({...track,[e.target.name]:e.target.value})
//         console.log(track)
//     }


//   return (
//     <div>
//         <h1>Expense Tracker</h1>
//         Id: <input name="id" onChange={handleChange} value={track.Id}/><br/><br/>
//         Expense_name: <input name="id" onChange={handleChange} value={track.name}/><br/><br/>
//         Expense_category: <input name="id" onChange={handleChange} value={track.catergory}/><br/><br/>
//         Expense_price: <input name="id" onChange={handleChange} value={track.price}/><br/><br/>
//         <button type="submit">POST</button>
      
//     </div>
    
//   )
// }

// export default Expense

import React from 'react'
import { useState , useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'



const Expense = () => {
    

    const [storage , setStorage] = useState (
        {
            id : sessionStorage.getItem ("id") || "" ,
            name : sessionStorage.getItem ("expenseName") || "" ,
            price : sessionStorage.getItem ("expensePrice") || "" ,
            category : sessionStorage.getItem ("expenseCategory") || "" ,
        }
    )
    const handleChange=(e)=>{
    
    setStorage( {...storage ,  [e.target.name] : e.target.value})
    sessionStorage.setItem(e.target.name , e.target.value)
     }

      const postData = () =>{
        axios.post( ' http://localhost:5000/addexpense ', storage)
     }

     const editData = () =>{
        axios.put(`http://localhost:5000/addexpense/ {storage.id} `, storage)
     }

     const deleteData = () =>{
        axios.delete(`http://localhost:5000/addexpense/ {storage.id} `, storage)
     }

     useEffect (()=>{
        axios.get('http://localhost:5000/addexpense')
        .then(res=>console.log(res.data))
     })

  
  return (
    <div>
          
            <h1>Expense Tracker</h1>

            
            Id:<input name = "id" onChange={handleChange}  value = {storage.id} /> <br/><br/>

           Expense_name <input name = "name" onChange={handleChange} value = {storage.name}  /> <br/><br/>

         
           Expense_price <input name = "price" onChange={handleChange}  value = {storage.price}  /> <br/><br/>

            
           Expense Category:  <input name = "category" onChange={handleChange}  value = {storage.description}  /> <br/><br/>

           <> <button onClick={postData} >POST</button> </> <> </>
            <button onClick={editData}  >EDIT</button><> </>
            <button onClick={deleteData} >DELETE</button><br/><br/>
            
            <Link to="/myexpense" >
              <button>MY EXPENSES</button>
            </Link>
        
    </div>
  )
}

export default Expense