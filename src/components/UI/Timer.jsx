import { useState, useRef, useEffect } from "react";
import "./Timer.css";

export function Timer({ initialSeconds =60, endgameFunction, }) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const timerId = useRef(null);
  const progress = (seconds / initialSeconds) * 100;

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  function startTimer() {
    if (timerId.current) return;
    timerId.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          stopTimer();
          setTimeout(() => endgameFunction(0, true), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerId.current);
    timerId.current = null;
  }

  return (
  <div className="timer-container">
    <div 
      className="timer-mask"
      style={{ width: `${progress}%` }}
    >
      <img src="/sprites/progress.png" className="timer-image" />
    </div>
  </div>
  );
}