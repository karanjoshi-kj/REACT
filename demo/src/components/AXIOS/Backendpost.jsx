import axios from 'axios';
import React, { useState } from 'react'

const Backendpost = () => {
    const [userdata , setuserdata] = useState({
        name : "" ,
        email : "" ,
        course : "" ,
        semester : ""
    });

    
    const handlechange = (e) => {
        setuserdata({
            ...userdata,
            [e.target.name]:e.target.value
        })
    }

    const createpost = async (e) => {
        try {
            const output = await axios.post(
                "http://localhost:5000/api/students" ,
                userdata ,
            )
            return output ;
        } catch (error) {
            console.log("ERROR" , error);
                 return null ;
        }
    }
    

    const sumbitform = (e) =>{
        e.preventDefault();
        // console.log(userdata);
const res = createpost();
console.log(res);

    }
  return (
    <div>
      <form onSubmit={sumbitform}>
        <input
        type="text"
        name="name"
        placeholder="ENTER THE NAME"
        value={userdata.name}
        onChange={handlechange}
        />
        <input
        type="email"
        name="email"
        placeholder="ENTER THE EMAIL"
        value={userdata.email}
        onChange={handlechange}
        />
        <input
        type="text"
        name="course"
        placeholder="ENTER THE COURSE"
        value={userdata.course}
        onChange={handlechange}
        />
        <input
        type="number"
        name="semester"
        placeholder="ENTER THE SEMSETER"
        value={userdata.semester}
        onChange={handlechange}
        />
         <input type="submit" value="SUBMIT KARO" />
      </form>
    </div>
  )
}

export default Backendpost
