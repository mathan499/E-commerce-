
// import  {useState} from 'react'
// import axios from 'axios'
// import { useEffect } from 'react'

// const Datasharing = () => {
//     // cosnt [name,setName] = useState(sessionStorage.getItem("name" || 
    
//     const [storage,setStorage]=useState(
//         {
//             id: sessionStorage.getItem("id") || "",
//             name: sessionStorage.getItem("name") || "",
//             price: sessionStorage.getItem("price") || "",
//             desc: sessionStorage.getItem("desc") || "",
            
//         }
//     )
//     const handleChange = (e) => {
//         e.preventDefault();
//     //    setItem("name",e.target.value)
//     setStorage({...storage,[e.target.name]: e.target.value})
//        sessionStorage.setItem(e.target.name,e.target.value)
//     }

//     //  const PostData = () => {
//     //     axios.put("http://localhost:5000/addProduct",storage)
//     //    }


//        const PostData = () => {
//         axios.delete("http://localhost:5000/addProduct",storage)
//        }

//        useEffect(()=>{
//         axios.get('http://localhost:5000/addProduct')
//         .then(res=>console.log(res.data))

//        },[])
       
//   return (
//     <div>
//         <form>

//             <label>ID</label> <input name="id" onChange={handleChange} value={storage.id}/><br/>
//             <label>Name</label><input name="name" onChange={handleChange} value={storage.name}/><br/>
//             <label>price</label><input name="price" onChange={handleChange} value={storage.price}/><br/>
//             <label>desc</label><input name="desc" onChange={handleChange} value={storage.desc}/><br/>
//             <button type="submit">POST</button>
//         </form>

      
//     </div>
//   )

// }
// export default Datasharing




import React from 'react'
import { useState , useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { Link } from "react-router-dom";



const Datasharing = () => {

    const navigate = useNavigate();

      const [userData, setUserData] = useState([]);
    

     useEffect(() => {
        axios
          .get('http://localhost:5000/addexpense')
          .then((res) => setUserData(res.data))
          .catch((err) => console.error(err));
      }, []);


  return (
    <div>

        <h1>Expenses</h1>
        <Link to="/">
        <button > Back </button>
        </Link>
       

    {userData.map((i)=>{
        return(
            <>
            <p>{i.id}</p>
            <p>{i.name}</p>
            <p>{i.price}</p>
            <p>{i.category}</p>
            </>
        )
    })}
               

    </div>
  )
}

export default Datasharing