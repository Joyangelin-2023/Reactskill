import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);
  const handleReset = () => setCount(0);

  return (
    <div className="counter-container">
      <div className="counter-card">
        <h2 className="counter-title">React Counter</h2>
        <div className="counter-value">{count}</div>
        <div className="button-group">
          <button className="btn decrement" onClick={handleDecrement}>
            - Decrement
          </button>
          <button className="btn reset" onClick={handleReset}>
            Reset
          </button>
          <button className="btn increment" onClick={handleIncrement}>
            + Increment
          </button>
        </div>
      </div>
    </div>
  );
}
