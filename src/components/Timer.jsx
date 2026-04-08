import { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const formatTime = () => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <div className="card timer">
      <h2>Pomodoro ⏱️</h2>
      <h3>{formatTime()}</h3>

      <div>
        <button onClick={() => setIsRunning(true)}>▶</button>
        <button onClick={() => setIsRunning(false)}>⏸</button>
        <button
          onClick={() => {
            setSeconds(1500);
            setIsRunning(false);
          }}
        >
          🔄
        </button>
      </div>
    </div>
  );
}

export default Timer;