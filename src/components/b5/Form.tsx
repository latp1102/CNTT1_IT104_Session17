import React, { useState } from 'react'

export default function Form() {
    const [text, setText] = useState("");
    const handleSubmit = (e: React.FormEvent<HTMLInputElement>) => {
        setText(e.target.value)
    }
  return (
    <div>
        <input onChange={handleSubmit} type="text" placeholder="Nhập nội dung"
        value={text}/>
        <p>{text}</p>
    </div>
  )
}
