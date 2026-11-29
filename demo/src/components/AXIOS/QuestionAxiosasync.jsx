import React, { useEffect, useState } from 'react'
import { fooddata } from './Axiosgetdata';

const QuestionAxiosasync = () => {
    const [getfooddata , setgetfooddata] = useState([]);

    useEffect(()=>{
        setgetfooddata(fooddata);
    } ,[]);
  return (
    <div>
      
    </div>
  )
}

export default QuestionAxiosasync
