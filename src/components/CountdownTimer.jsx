import { useState, useEffect } from "react";
import "../Styles/CountdownTimer.css";

const CountdownTimer = () => {
  const INITIAL_TIME = 60;
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let intervalId = null;

    if (isActive && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prevTime) => {
          // If the timer is about to hit zero, stop the timer right here!
          if (prevTime <= 1) {
            setIsActive(false);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isActive, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="timer-container">
      <div className="timer-card">
        <h2 className="timer-title">Countdown Timer</h2>
        <div
          className={`timer-display ${timeLeft === 0 ? "timer-finished" : ""}`}
        >
          {formatTime(timeLeft)}
        </div>

        <div className="timer-controls">
          <button
            className={`timer-btn ${isActive ? "btn-pause" : "btn-start"}`}
            onClick={() => setIsActive(!isActive)}
            disabled={timeLeft === 0}
          >
            {isActive ? "Pause" : "Start"}
          </button>

          <button
            className="timer-btn btn-reset-timer"
            onClick={() => {
              setIsActive(false);
              setTimeLeft(INITIAL_TIME);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
