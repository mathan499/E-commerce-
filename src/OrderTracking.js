// import { useEffect,useState} from 'react'
// import axios from 'axios'
// const OrderTracking=()=>{
//     const [orders,setOrders]=useState([]);
//     const [search,setSearch]=useState("");
//     useEffect(()=>{
//         axios.get("http://localhost:5000/")
//         .then((res)=>{
//             setOrders(res.data)
//         })
//     },[])
//     console.log(orders)
//     const filteredValue = orders.filter((i)=>{ return i.orderID.toString().includes(search)})
//     console.log(filteredValue)
//     return(
//         <>
//         <input onChange={(e)=>setSearch(e.target.value)}/>
//         {filteredValue.map((i)=>{
//             return(
//                 <>
//                 <p>{i.orderStatus}</p>
//                 </>
//             )
//         })}
//         </>
//     )
// }
// export default OrderTracking


// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'
// import axios from 'axios';
// import Chip from '@mui/material/Chip';
// function OrderTracking() {
//     const [track, settrack] = useState([]);
//     const [search, setsearch] = useState("")
//     const [input,setinput] = useState("");
//     const [show,setshow] = useState(false);
//     const tracker = (e) => {
//         e.preventDefault();
//         setsearch(input);
//         setshow(true);
//     }       
//     useEffect(() => {
//         axios.get("http://localhost:8000/showproduct")
//             .then((res) => settrack(res.data))
//             .catch((err) => {
//                 console.log(err.message);
//             })
//     }, [])
//     return (
//         <center>
//             <h1>Track Product</h1>
//             <form onSubmit={tracker}>
//             <input onChange={(e) => setinput(e.target.value)} />
//             <button type='Submit' style={{background:"blue"}}>Tracker </button>
//             </form>
//             {show && search !== "" && track
//                 .filter((item) => item.productID.toString().includes(search))
//                 .map((item) => (
//                     <div style={{ borderRadius: "20px", border: "2px solid black", marginLeft: "400px", marginRight: "400px", gap: "20px", paddingBottom: "20px", marginBottom: "20px", textAlign: "center" }}>
//                         <h1>Name:{item.name}</h1>
//                         <h3>ID: {item.productID}</h3>
//                         <h3>Price: Rs. {item.price}</h3>
//                         <h3>Status: {item.status}</h3>
//                         <Chip style={
//                             item.status === "confirmed" || item.status === "shipped" || item.status === "out of delivery" || item.status == "delivered"
//                                 ? { width: "100px", background: "green" }
//                                 : { width: "100px", background: "white" }
//                         } />

//                         <Chip style={
//                             item.status === "shipped" || item.status === "out of delivery" || item.status === "delivered"
//                                 ? { width: "100px", background: "green" }
//                                 : { width: "100px", background: "white" }
//                         } />
//                         <Chip style={
//                             item.status === "out of delivery" || item.status === "delivered"
//                                 ? { width: "100px", background: "green" }
//                                 : { width: "100px", background: "white" }
//                         } />
//                         <Chip style={
//                             item.status === "delivered"
//                                 ? { width: "100px", background: "green" }
//                                 : { width: "100px", background: "white" }
//                         } />
//                     </div>
//                 ))}
//         </center>
//     )
// }

// export default OrderTracking





import React, { useState, useEffect } from "react";
import axios from "axios";

function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filtered = orders.filter((item) =>
    item.orderId?.toLowerCase().includes(search.toLowerCase())
  );

  // The 4 stages matching your Admin dropdown
  const steps = ["Order Placed", "Shipped", "Out for Delivery", "Delivered"];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Track Your Order</h2>
      <input
        type="text"
        placeholder="Search by Order ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px", marginBottom: "20px" }}
      />

      {filtered.map((item) => {
        // Get step number: 0 = Order Placed, 1 = Shipped, 2 = Out for Delivery, 3 = Delivered
        const currentStep = steps.indexOf(item.status);

        return (
          <div
            key={item._id}
            style={{ border: "1px solid #ccc", padding: "20px", marginBottom: "15px", borderRadius: "6px" }}
          >
            <h3>Order ID: {item.orderId}</h3>
            <p>Customer: {item.customerName}</p>
            <p style={{ marginBottom: "25px" }}>Product: {item.productName}</p>

            {/* Horizontal Progress Bar */}
            <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
              {steps.map((step, index) => {
                const isCompleted = index <= currentStep;
                const isLineBlue = index < currentStep;

                return (
                  <div
                    key={step}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative" }}
                  >
                    {/* Blue/Gray Line connecting the circles */}
                    {index < steps.length - 1 && (
                      <div
                        style={{
                          position: "absolute",
                          top: "14px",
                          left: "50%",
                          width: "100%",
                          height: "4px",
                          backgroundColor: isLineBlue ? "#1976d2" : "#ddd",
                          zIndex: 0
                        }}
                      />
                    )}

                    {/* Circle with Checkmark */}
                    <div
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        backgroundColor: isCompleted ? "#1976d2" : "#fff",
                        border: isCompleted ? "2px solid #1976d2" : "2px solid #ccc",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        zIndex: 1
                      }}
                    >
                      {isCompleted ? "✓" : ""}
                    </div>

                    {/* Step Name */}
                    <span
                      style={{
                        marginTop: "8px",
                        fontSize: "13px",
                        fontWeight: index === currentStep ? "bold" : "normal",
                        color: isCompleted ? "#000" : "#888"
                      }}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default OrderTracking;