import axios from 'axios';
import React, { useState } from 'react'

const BackendPost2 = () => {
    const [userdata, setuserdata] = useState({
         studentName:"",
        fatherName:"",
        motherName:"",
        email:"",
        mobile:"",
        dateOfBirth:"",
        gender:"",
        course:"",
        qualification:"",
        percentage:""
    })

    const handlechange = (e) =>{
        setuserdata({
            ...userdata,
            [e.target.name]:e.target.value
        })
    }

    const postrequest =  async (e) => {
        try {
            const output = await axios.post("http://localhost:5000/api/admission/register" , userdata)  
            return output ;
        }
        catch (error) {
            console.log("ERROR");
        }
    }

    const submitform = (e) => {
        e.preventDefault() ;
        const result = postrequest();
        console.log(result);
        
    }
  return (
    <div>
      <form onSubmit={submitform}>
        <input 
        type="text"
        name="studentName"
        placeholder="ENTER THE STUDENT NAME"
        value={userdata.name}
        onChange={handlechange}
        />
        <input 
        type="text"
        name="fatherName"
        placeholder="ENTER THE FATHER NAME"
        value={userdata.fatherName}
        onChange={handlechange}
        
        />
        <input 
        type="text"
        name="motherName"
        placeholder="ENTER THE MOTHER NAME"
        value={userdata.motherName}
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
        name="mobile"
        placeholder="ENTER THE MOBIKE NUMBER"
        value={userdata.mobile}
        onChange={handlechange}
        />
        <input 
        type="text"
        name="dateOfBirth"
        placeholder="ENTER THE STUDENT DOB"
        value={userdata.dateOfBirth}
        onChange={handlechange}
        />
        <input 
        type="text"
        name="gender"
        placeholder="ENTER THE STUDENT GENDER"
        value={userdata.gender}
        onChange={handlechange}
        />
        <input 
        type="text"
        name="course"
        placeholder="ENTER THE STUDENT COURSE"
        value={userdata.course}
        onChange={handlechange}
        />
        <input 
        type="text"
        name="qualification"
        placeholder="ENTER THE STUDENT QUALIFICATION"
        value={userdata.qualification}
        onChange={handlechange}
        />
        <input 
        type="text"
        name="percentage"
        placeholder="ENTER THE STUDENT PERCENTAGE"
        value={userdata.percentage}
        onChange={handlechange}
        />
        <input type="submit" value="SUBMIT" />
      </form>
    </div>
  )
}

export default BackendPost2
