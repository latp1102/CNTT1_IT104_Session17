import React, { useEffect, useState } from 'react'

export default function Clean() {
    const [time, setTime] = useState<number>(0);
    useEffect(() => {
        const timerId =  setInterval(() => {
            setTime((prev) => prev +1)
        }, 1000);
        return () => {
            clearInterval(timerId);
        }
    }, []);


    useEffect(() => {
        const handleResize = () => {
            console.log("resize");
        }

        window.addEventListener("re", handleResize);
        return () => window.removeEventListener("re", handleResize);
    }, [])
  return (
    <div>
    <h2>Time: {time}</h2></div>
  )
}
