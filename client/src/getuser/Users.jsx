import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'
function Users() {
    const [allusers,setAllUsers]=useState([])
    useEffect(()=>{
 async function show(){

    await axios.get("http://localhost:8999/api/users").then((res)=>{
        setAllUsers(res.data)
        console.log(res.data)
    }).catch((err)=>{
        console.log(err.response.data)
    })

}
show()
 },[])
  return (
    <div>
      <h2>All user Details</h2>
      <table border='2'>
     {allusers.map((item,index)=>
    <tr>
    <td>{item.name} {item.email} {item.address}</td>
    </tr>
    )}
    </table>
    </div>
  )
}
export default Users