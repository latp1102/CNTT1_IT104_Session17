import React, { useState } from 'react'
type User = {
    email?: string;
    password?: string;
    address?: string;
    dateOfBirth?: string;
}
export default function Function() {
  const [email, setEmail] = useState<string>("nva@gmail/com");
  const [password, setPassword] = useState<string>("123");
  const [add, setAdd] = useState<string>("thanh xuân");

  const [user, setUser] = useState<User | null>({
    email: "nva@gmail.com",
    address: "thanh xuân",
    password: "123",
  });
  const [count, setCount] = useState(0);

  const handle = (): void => {
    // setCount(count + 1);
    setCount((prev) => prev +1);//0
    setCount((prev) => prev +2);//1
    setCount((prev) => prev +3);//3
    setCount((prev) => prev +4);//6
  }

  const handlee = (): void => {
    setUser({
        ...user,
        dateOfBirth:"20-09-2025",
    });
  }
  return (
    <div>
        <h2>email: {email}</h2>
        <h2>password: {password}</h2>
        <h2>cout: {count}</h2>
        <h2>User: {JSON.stringify(user)}</h2>
        <button onClick={handle}>Incre</button>
        <button onClick={handlee}>IN</button>
    </div>
  )
}
