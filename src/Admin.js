// import React, { useState } from 'react';
// import axios from 'axios';
// import {Button, } from '@mui/material'

// function ProductOrder() {
 
//   const [product, setProduct] = useState({productId:'',productName:'',productStatus:''});

//   function handleChange(e) {
//     setProduct({  ...product,[e.target.name]: e.target.value
//     });
//   }

//   function handleAddProduct() {
//     axios.post('http://localhost:5000/add', product)
//       .then(function(res) {
   
//       });
//   }

//   return (
//     <>
//       <div>
//         <h1>Admin Page</h1>
        
//       Product ID:  <input  type="number" name="productId" value={product.productId} onChange={handleChange}/><br /><br />

//        Product Name: <input  type="text" name="productName" value={product.productName} onChange={handleChange}/> <br /><br />

//       Product Status: <input  type="text" name="productStatus" value={product.productStatus}onChange={handleChange}/><br /><br />
//       </div>

//       <button onClick={handleAddProduct} variant="contained">submit</button>
//     </>
//   );
// }

// export default ProductOrder;

// import React from 'react'
// import { useState , useEffect } from 'react'
// import axios from 'axios'


// const ProductOrder= () => {
//     //const [name , setName] = useState ( sessionStorage.getItem ("name") || " " )

//     const [storage , setStorage] = useState (
//         {
//             id : sessionStorage.getItem ("id") || "" ,
//             name : sessionStorage.getItem ("name") || "" ,
//             price : sessionStorage.getItem ("price") || "" ,
//             description : sessionStorage.getItem ("description") || "" ,
//         }
//     )
//     const handleChange=(e)=>{
//     //     setName(e.target.value)
//     //     sessionStorage.setItem("name" , e.target.value)
//     setStorage( {...storage ,  [e.target.name] : e.target.value})
//     sessionStorage.setItem(e.target.name , e.target.value)
//      }

//       const postData = () =>{
//         axios.post( ' http://localhost:5000/addproduct ', storage)
//      }

//      const editData = () =>{
//         axios.put(`http://localhost:5000/addproduct/ ${storage.id} `, storage)
//      }

//      const deleteData = () =>{
//         axios.delete(`http://localhost:5000/addproduct/ ${storage.id} `, storage)
//      }

//      useEffect (()=>{
//         axios.get('http://localhost:5000/addproduct')
//         .then(res=>console.log(res.data))
//      })

  
//   return (
//     <div>
//         <form > 
           
           
//             <input name = "id" onChange={handleChange} placeholder='ID' value = {storage.id}/><br/><br/>
//             <input name = "name" onChange={handleChange} placeholder='NAME' value = {storage.name}/> <br/><br/>
//             <input name = "price" onChange={handleChange} placeholder='PRICE' value = {storage.price}/> <br/><br/>
//             <input name = "description" onChange={handleChange} placeholder='DESCRIPTION' value = {storage.description}/> <br/><br/>
//          <>
//             <button onClick={postData}>POST</button> </>
//           <>  <button onClick={editData}>EDIT</button> </>
//             <button onClick={deleteData}>DELETE</button>
            
//         </form>
//     </div>
//   )
// }
// export default ProductOrder

import React, { useState, useEffect } from "react";
import axios from "axios";

function Admin() {
  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");

  // Get all orders from backend
  const getOrders = () => {
    axios.get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getOrders();
  }, []);

  // Add new order
  const addOrder = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/orders", { orderId, customerName, productName })
      .then(() => {
        setOrderId("");
        setCustomerName("");
        setProductName("");
        getOrders(); // Refresh table
      })
      .catch((err) => alert("Error: " + err.message));
  };

  // Update order status
  const updateStatus = (id, status) => {
    axios.put(`http://localhost:5000/orders/${id}`, { status })
      .then(() => getOrders())
      .catch((err) => alert("Error: " + err.message));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <form onSubmit={addOrder} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Order ID (e.g., ORD101)"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 15px" }}>Add Order</button>
      </form>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Status</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((item) => (
            <tr key={item._id}>
              <td>{item.orderId}</td>
              <td>{item.customerName}</td>
              <td>{item.productName}</td>
              <td>{item.status}</td>
              <td>
                <select
                  value={item.status}
                  onChange={(e) => updateStatus(item._id, e.target.value)}
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;
















