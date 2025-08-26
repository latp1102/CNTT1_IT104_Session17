import React, { useState } from 'react'

export default function Toggle() {
    const [show, setShow] = useState(false);
    const handleClick = () => {
        setShow(prev => prev === true ? false : true);
    }
  return (
    <div>
        <button onClick={handleClick}>{show ? "Ẩn" : "Hiện"}</button>
        {show && <h3>Tiêu đề văn bản</h3>}
    </div>
  )
}
