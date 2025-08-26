import React, { useEffect, useState } from 'react'

export default function DemoUse() {
    const [count, setCount] = useState<number>(0);
    const [title, setTitle] = useState<String>("");
    //truong hop 1
    // useEffect(() => {
    //     console.log("callback: đc gọi");
        
    //     document.title = title;
    // });

    // trhop 2
    useEffect(() => {
        console.log("hh");
        
    }, []);

    // th 3
    useEffect(() => {
        console.log("thứ 3");
        
    }, [count, title]);
  return (
    <>
        {console.log("heloo")}
        <h1>count: {count}</h1>
        <button onClick={() => setCount(count+1)}>Count</button>
        <input type="text" onChange={(e) => setTitle(e.target.value)}/>
        <h1>DemouseEffect</h1>
    </>
  )
}
