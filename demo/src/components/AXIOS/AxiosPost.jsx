import axios from "axios";
const AxiosPost = () => {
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
    } catch (error) {
      console.log(error);
    }
  };
  createPost();

  return (
    <div>
      <h1> LEARNING AXIOS POST </h1>
    </div>
  );
};

export default AxiosPost;