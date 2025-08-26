import { useState } from "react"

export default function FullName() {
    const [name, setName] = useState<string>("Nguyễn Văn A");
  return (
    <div>
        <h2>Họ và tên: {name}</h2>
    </div>
  )
}
