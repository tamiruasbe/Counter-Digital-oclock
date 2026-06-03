import { useState, useEffect } from "react";
import "../Styles/DigitalClock.css";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const formatTime = () => {
    return time.toLocaleTimeString();
  };

  return (
    <div className="clock-container">
      <div className="clock-card">
        <h2 className="clock-title">Digital Clock</h2>
        <div className="clock-display">{formatTime()}</div>
        <p className="clock-date">
          {time.toLocaleDateString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </div>
  );
};

export default DigitalClock;
