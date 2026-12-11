import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Axiosget = () => {
    const[userdata , setuserdata] = useState([]);  
    
    const getdata = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/students/1');
            console.log(res);
            // console.log(res.data.message);
            
            // setuserdata(res.data.data);
            // console.log(setuserdata);
            
        } catch (error) {
            console.log(
            error.response?.data?.message || error.message
        );

        }
    };

    // useEffect(()=>{
    //     axios.get("http://localhost:5000/api/students/12").then((response)=>{
    //         console.log(response); //? IT WILL PRINT ALL VALUES IN THE CONSOLE .
    //     //     setuserdata(response.data.data); //? TO PRINT ONLY DATA IN THE CONSOLE .
    //     // console.log(response.data.message);
        
    //       }).catch((e)=>{
    //         console.log(e);
    //     })
    // },[]);
    
    useEffect(()=>{
getdata();
    },[])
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
