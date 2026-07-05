import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const handleIncre = () => {
    setCount((prev) => prev + 1);
  };
  return (
    <div>
      <p> {count} </p>
      <button onClick={handleIncre}>Increment</button>
      <button>decrement</button>
    </div>
  );
};

export default App;
