import React, { useState } from 'react'

export default function Theme() {
    const [color, SetColor] = useState("black");
    const handleClick = () => {
        SetColor(color === "black" ? "red" : "black");
    }
  return (
    <div>
        <h2 style={{color: color}}>Tiêu đề văn bản</h2>
        <button onClick={handleClick}>Thay đổi màu</button>
    </div>
  )
}
