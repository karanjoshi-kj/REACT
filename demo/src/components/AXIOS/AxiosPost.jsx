import axios from "axios";
import { useEffect, useState } from "react";

const AxiosPost = () => {
  const [postData, setPostData] = useState([]);

  const createPost = async () => {
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          userId: 11,
          id: 15,
          title: "Learing Axios Post Request",
          body: "Learing Axios",
        },
      );
      console.log(res.status);
      console.log(res);
      console.log(res.data);
      setPostData([res.data]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    createPost();
  }, []);

  return (
    <div>
      <h1> LEARNING AXIOS POST </h1>
      {postData.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.body}</p>
          <p>User ID: {item.userId}</p>
        </div>
      ))}
    </div>
  );
};

export default AxiosPost;





// 3 INPUT BOX BNAO(NAME , FATHER , EMAIL) UNME SE DATA LENA H AUR FRR POST SE DAT BEJNA H AUR FRR JAISE HEE STAUTS CODE AAYEGA TO ALERT MSG AANA CHAIYE LOGIN SUCCESSULL WRNA NOT LOGIN  