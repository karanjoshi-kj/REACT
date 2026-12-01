import axios from 'axios';
import React, { useState } from 'react'

const QuestionPost = () => {
    const [user , setuser] = useState({
        name : " " ,
        father : " ",
        email : " "
    })

    const handlechange = (e) => {
        e.preventDefault();
        setuser({
            ...user ,
            [e.target.name] : e.target.value
        })
    }

     
    const createpost = async (e) => {
        console.log("CHEKC DATA");
        
        try {
            const res = await axios.post(
                "https://jsonplaceholder.typicode.com/posts" ,
                user
                
            )
            return(res);
            
        } catch (error) {
            console.log("ERROR");
        }
    }
    
    const sumbitform = () => {
        console.log("data kha h ");
        
        const responsedata = createpost();
        if (responsedata.status === 201) {
            alert("USER CREATED SUCCESSFULLY")
            console.log(responsedata);
            
        }
        else{
            alert("ERROR")
        }
    } 
  return (
    <div>
      <h1>QUESTION ON AXIOS POST</h1>
      <form onSubmit={sumbitform}>
      <input 
      type="text"
      name="name"
      value={user.name}
      onChange={handlechange}
      />
      <input 
      type="text"
      name="father"
      value={user.father}
      onChange={handlechange}
      />
      <input 
      type="email"
      name="email"
      value={user.email}
      onChange={handlechange}
      />
      </form>

<input type="submit" value="SUBMIT KARO" />
      {/* <button onClick={handlechange}>HIT</button> */}
    </div>
  )
}

export default QuestionPost
