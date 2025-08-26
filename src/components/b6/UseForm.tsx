import React, { useState } from 'react'

export default function UseForm() {
    const [text, setText] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value)
    }
  return (
    <div>
        <textarea onChange={handleChange} value={text} name="" id=""></textarea>
        <p>Số ký tự: {text.length}</p>
    </div>
  )
}
