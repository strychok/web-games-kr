import { useState, useRef, useEffect } from "react";
import "./Timer.css";

export function Timer({ initialSeconds = 60, endgameFunction }) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const progress = (seconds / initialSeconds) * 100;
  const endgameRef = useRef(endgameFunction);

  useEffect(() => {
    endgameRef.current = endgameFunction;
  }, [endgameFunction]);

  useEffect(() => {
    const timerId = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          setTimeout(() => {
            endgameRef.current?.(0, true);
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="timer-container">
      <div 
        className="timer-mask"
        style={{ width: `${progress}%` }}
      >
        <img src="/sprites/progress.png" className="timer-image" alt="timer progress" />
      </div>
    </div>
  );
}