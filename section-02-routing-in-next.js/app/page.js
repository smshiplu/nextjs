'use client';

import { useState } from "react";

export default  function Home() {
  const [fruits, setFruits] = useState(['apple', 'banana', 'orange']);

  return (
    <div className="mt-8 space-y-4">
      <h1 className="text-4xl font-bold text-primary">Welcome to the Home Page</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit eius et quod! Assumenda iste obcaecati reprehenderit molestias vero aliquam incidunt nesciunt hic, doloribus tempora saepe architecto sapiente illum magnam maiores!</p>
      <ul className="list-disc list-inside">
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
      <button onClick={() => {
        // setFruits(null)
        // console.log(object);
        
      }}>Click Me</button>
    </div>
  );
}
