import axios from 'axios';
import React, { useState } from 'react'

const Backendpost = () => {
    const [userdata , setuserdata] = useState({
        name : "" ,
        email : "" ,
        course : "" ,
        semster : ""
    });

    const handlechange = (e) => {
        setuserdata({
            ...userdata,
            [e.target.name]:[e.target.value]
        })
    }

    const createpost = async (e) => {
        try {
            const output = await axios.post(
                "http://localhost:5000/api/students"
            )
            console.log(output);
        } catch (error) {
                        
        }
    }
    createpost();
  return (
    <div>
      <form>
        <input
        type="text"
        name="name"
        onChange={handlechange}
        />
        <input
        type="email"
        name="email"
        onChange={handlechange}
        />
        <input
        type="text"
        name="course"
        onChange={handlechange}
        />
        <input
        type="number"
        name="semster"
        onChange={handlechange}
        />
        
      </form>
    </div>
  )
}

export default Backendpost
