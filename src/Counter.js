import { useState } from "react";

function App() {
  const [count, setCount] = useState(5);

  function handleDrecrement() {
    setCount((prev) => prev - 1);
  }
  function handleIncrement() {
    setCount((prev) => prev + 1);
  }
  const date = new Date("december 16 2026");
  date.setDate(date.getDate() + count);
  return (
    <div>
      <button onClick={() => handleDrecrement()}>-</button>
      <span>
        {date.toDateString()} [{count}]
      </span>
      <button onClick={() => handleIncrement()}>+</button>
    </div>
  );
}

export default App;
