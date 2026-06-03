import { useState, useEffect } from "react";
import "../Styles/Styles.css";

const Counter = () => {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("count");
    return savedCount ? parseInt(savedCount, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  const increment = () => setCount((prevCount) => prevCount + 1);
  const decrement = () => setCount((prevCount) => prevCount - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <div className="counter-card">
        <h1 className="counter-title">React Persistent Counter</h1>

        <div className="counter-display">{count}</div>

        <div className="button-group">
          <button className="btn btn-decrement" onClick={decrement}>
            - Decrement
          </button>

          <button className="btn btn-reset" onClick={reset}>
            Reset
          </button>

          <button className="btn btn-increment" onClick={increment}>
            + Increment
          </button>
        </div>

        <p className="counter-note">
          Refresh the page! Your progress is saved.
        </p>
      </div>
    </div>
  );
};

export default Counter;
