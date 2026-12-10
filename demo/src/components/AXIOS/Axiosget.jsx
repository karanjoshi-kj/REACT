import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Axiosget = () => {
    const[userdata , setuserdata] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/api/student").then((response)=>{
            console.log(response); //? IT WILL PRINT ALL VALUES IN THE CONSOLE .
        //     setuserdata(response.data.data); //? TO PRINT ONLY DATA IN THE CONSOLE .
        // console.log(response.data.message);
        
          }).catch((e)=>{
            console.log(e);
        })
    },[]);
  return (
    <div>
      <h1>LEARNING AXIOS</h1>
      
      {/* {userdata.map((user)=>(
        <div key={user.id}>
            <h1>{user.name}</h1>
            <p>{user.course}</p>
            <p>{user.email}</p>
            <p>{user.semester}</p>
        </div>
      ))} */}
    </div>
  )
}

export default Axiosget
