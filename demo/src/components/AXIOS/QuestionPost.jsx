import axios from "axios";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const QuestionPost = () => {
  // Empty string "" use karo taaki khali input sahi se detect ho
  const [user, setuser] = useState({
    name: "",
    father: "",
    email: "",
  });

  const [submitdata , setsubmitdata] = useState(null) ;

  const handlechange = (e) => {
    setuser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const createpost = async (e) => {
    console.log("CHEKC DATA");

    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        user,
      );
      return res;
    } catch (error) {
      console.log("ERROR");
      return null;
    }
  };

  const sumbitform = async (e) => {
    e.preventDefault();
    console.log("data kha h ");

    // Bina data fill kiye submit rokne ke liye validation check
    if (!user.name.trim() || !user.father.trim() || !user.email.trim()) {
      toast.error("PEHLE SARA DATA FILL KARO");
      return;
    }

    const responsedata = await createpost();
    if (responsedata && responsedata.status === 201) {
      toast.success("USER CREATED SUCCESSFULLY");

      //? TOAST METHODS 
      toast.warning("USER CREATED SUCCESSFULLY");
      toast.info("USER CREATED SUCCESSFULLY");

      //? LOADING APNE APP EXIT NAHI HOTA H 
      // toast.loading("USER CREATED SUCCESSFULLY");
      console.log(responsedata);

      setsubmitdata(responsedata.data)
    } else {
           toast.error("ERROR")
    }
  };
  return (
    <div>
      <h1>QUESTION ON AXIOS POST</h1>
      <form onSubmit={sumbitform}>
        <input
          type="text"
          name="name"
          value={user.name}
          onChange={handlechange}
          required
        />
        <input
          type="text"
          name="father"
          value={user.father}
          onChange={handlechange}
          required
        />
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handlechange}
          required
        />
        <input type="submit" value="SUBMIT KARO" />
      </form>

      {submitdata && (
        <div>
          <h1>SUBMIT DATA</h1>
          <p><strong>ID : </strong>{submitdata.id}</p>
          <p><strong>NAME :</strong>{submitdata.name}</p>
          <p><strong>FATHER :</strong>{submitdata.father}</p>
          <p><strong>EMAIL :</strong>{submitdata.email}</p>
        </div>
      )}
      {/* <button onClick={handlechange}>HIT</button> */}
 
      <ToastContainer position="bottom-right" autoClose={5000}/>    
      
    </div>
// BY DEAFULT VO RIGHT M AATA H TO MSG CHANGE KARNE KE LIYE POSTION ATTRIBUTE KA USE KARTE H .
// AUR TOAST BY DEFAULT RESPONSIVE BHI HOTA H .
// AUTOCLOSE ATTRIBUTE IS TO SET TIMER TO REMOVE THE MSG 
 
  );
};

export default QuestionPost;