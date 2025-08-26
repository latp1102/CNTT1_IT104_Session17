import React, { useEffect, useRef, useState } from 'react'

export default function UseRef() {
    const headingRef = useRef(null);
    const inpRef = useRef<HTMLInputElement>(null);
    const [count, setSecond] = useState(0);
    console.log(headingRef.current);
    console.log(document.getElementById);
    useEffect(() => {
        inpRef.current?.focus();
    }, []);
    const handle = () => {
        setCount((prev) => prev + 1)

    }
  return (
    <div>
        <h1 ref={headingRef}> heading</h1>
        <h2>count: {count}</h2>
        <input type="text" ref={inpRef}/>
        <button onClick={handle}>Click me</button>
    </div>
  )
}
