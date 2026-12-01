import axios from 'axios';
import React, { useState } from 'react'

const QuestionPost = () => {
    const [user , setuser] = useState({
        name : " " ,
        father : " ",
        email : " "
    })

    const handlechange = (e) => {
        setuser({
            ...user ,
            [e.target.name] : e.target.value
        })
    }
console.log(user);

     
    const createpost = async (e) => {
        try {
            const res = await axios.post(
                "https://jsonplaceholder.typicode.com/posts" ,
                user
                
            )
            console.log(res);
            
        } catch (error) {
            console.log("ERROR");
        }
    }
    createpost();
  return (
    <div>
      <h1>QUESTION ON AXIOS POST</h1>
      <input 
      type="text"
      name="name"
      value={user.name}
    //   onChange={handlechange}
      />
      <input 
      type="text"
      name="father"
      value={user.father}
    //   onChange={handlechange}
      />
      <input 
      type="email"
      name="email"
      value={user.email}
    //   onChange={handlechange}
      />

      <button onClick={handlechange}>HIT</button>
    </div>
  )
}

export default QuestionPost
