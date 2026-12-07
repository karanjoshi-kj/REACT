import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';


const errormessage = [
    {
    "type" : "name",
    "message":"NAME LIKHO PAHLE"
},
    {
    "type" : "username",
    "message":"USERNAME LIKHO PAHLE"
},
    {
    "type" : "email",
    "message":"EMAIL LIKHO PAHLE"
},
    {
    "type" : "phone",
    "message":"NUMBER LIKHO PAHLE"
},
    {
    "type" : "website",
    "message":"WEBSITE LIKHO PAHLE"
},
]

const API_URL = "https://jsonplaceholder.typicode.com/users";
const Axiosminiproject = () => {
    const [formdata , setformdata] = useState({
        name : "" ,
        username : "",
        email : "" , 
        phone : "",
        website : "",
    });

    const handlechange = (e) => {
        setformdata({
            ...formdata,
            [e.target.name]:[e.target.value],
        });
    };

    const emptydata = errormessage.find((field) => {
        return(formdata[field.type].trim() === "")
    })
if (emptydata) {
    toast.error(errormessage.message);
}


    const createPost = async (e) => {
        console.log("data aa gya");
        
        try {
            const res = await axios.post(
                API_URL , formdata
            );
            return res;
        }
        catch (error) {
            console.log("ERROR");
            return null ; 
        }
    };

    createPost();
  return (
    <div>
      <h1>STUDENT MANAGEMENT SYSTEM</h1>

      <form>
        <div>
            <input 
            type="text"
            name="name"
            placeholder="ENTER THE NAME"
            value={formdata.name}
            onChange={handlechange}
            />
            <input 
            type="text"
            name="username"
            placeholder="ENTER THE USER NAME"
            value={formdata.username}
            onChange={handlechange}
            />
            <input 
            type="text"
            name="email"
            placeholder="ENTER THE EMAIL"
            value={formdata.email}
            onChange={handlechange}
            />
            <input 
            type="text"
            name="phone"
            placeholder="ENTER THE PHONE NUMBER"
            value={formdata.phone}
            onChange={handlechange}
            />
            <input 
            type="text"
            name="website"
            placeholder="ENTER THE WEBSITE"
            value={formdata.website}
            onChange={handlechange}
            />
        </div>
      </form>
    </div>
  )
}

export default Axiosminiproject
