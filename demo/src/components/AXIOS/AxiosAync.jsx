import axios from 'axios';
import React, { useEffect, useState } from 'react';

const AxiosAync = () => {
    const [userdata, setuserdata] = useState([]);

    // const getdata = async () => {
    //     try {
    //         const res = await axios.get('https://jsonplaceholder.typicode.com/users');
    //         console.log(res);
    //         setuserdata(res.data);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };

    useEffect(() => {
        setuserdata(getdata);
    }, []);

    return (
        <div>
            <h1>USER DETAILS</h1>
            {userdata.map((user) => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <p>{user.username}</p>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
};

export default AxiosAync;