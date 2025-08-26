import React, { useState } from 'react'

export default function Product() {
    const [id, setId] = useState<number>(1);
    const [name, setName] = useState<string>("Coca cola");
    const [price, setPrice] = useState<string>("1000$");
  return (
    <div>
        <h2>Thông tin sản phẩm</h2>
        <b>Id: {id}</b>
        <br />
        <b>Name: {name}</b>
        <br />
        <b>Price: {price}</b>
    </div>
  )
}
