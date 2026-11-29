import axios from 'axios'
    // export const getdata = async () => {
    //     try {
    //         const res = await axios.get('https://jsonplaceholder.typicode.com/users');
    //         console.log(res);
    //         return(res.data);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };


    export const fooddata = async ()  => {
        try {
            const output = await axios.get('https://dummyjson.com/recipes')
            console.log(output);
            return(output.name)
        } catch (error) {
            
        }
    }