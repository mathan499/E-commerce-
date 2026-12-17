import React from 'react'
import './StudentCard.css'

const StudentCard = ({data}) => {
    console.log(data)
  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>Name </th>
                    <th>UserName</th>
                    <th>Email</th>
                    <th>Address</th>
                </tr>
            </thead>

            {data.map((i)=>{
                return(
                    <>
                    <tbody>
                        <tr>
                            <td>{i.name}</td>
                            <td>{i.username}</td>
                            <td>{i.email}</td>
                            <td>{i.address.city}</td>
                        </tr>
                    </tbody>
                    </>
                )
            })}
        </table>
        <form >
        <input type='text' placeholder='Enter Name'></input><br/><br/>
        <input type='email' placeholder='Enter email '></input><br/><br/>
        <button type='Submit' >submit</button>

       </form>
        
    </div>
  )
}

export default StudentCard