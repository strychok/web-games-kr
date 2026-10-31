import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameLogic } from "../useGameLogic";
import "./Bubble.css";
import DraggableCircle from "./DragBubble";
import { Timer } from "../UI/Timer";
import { Stars } from "../UI/Stars";

const PENALTY_PHRASES = [
  "Ужасная компания!",
  "Отвратительный сервис!",
  "Никому не рекомендую!",
  "Больше сюда ни ногой!"
];

export default function BubbleGameContainer({ endgameFunction }) {
  const [penaltyNotice, setPenaltyNotice] = useState(null);
  const penaltyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (penaltyTimeoutRef.current) {
        clearTimeout(penaltyTimeoutRef.current);
      }
    };
  }, []);

  function inRange(value, min, max) {
    return value >= min && value <= max;
  }

  const containerRef = useRef(null);

  const {
    circles,
    containerHeight,
    removeCircle,
    handleCircleFall,
    rating,
  } = useGameLogic(containerRef, 5, 3);

  const onCircleFall = (circleData) => {
    handleCircleFall(circleData);

    if (circleData.color === "red") {
      const phrase = PENALTY_PHRASES[Math.floor(Math.random() * PENALTY_PHRASES.length)];
      setPenaltyNotice({
        id: Date.now() + Math.random(),
        text: `-0.5 ${phrase}`,
      });

      if (penaltyTimeoutRef.current) {
        clearTimeout(penaltyTimeoutRef.current);
      }
      penaltyTimeoutRef.current = setTimeout(() => {
        setPenaltyNotice(null);
      }, 1000);
    }
  };

  function handleTimerEnd() {
    console.log("таймер умер", rating);

    endgameFunction(ratingRef.current);
  }

let starIndex = 0;
if (inRange(rating, 83, 100)) {
  starIndex = 1;
} else if (inRange(rating, 66, 83)) {
  starIndex = 2;
} else if (inRange(rating, 49, 66)) {
  starIndex = 3;
} else if (inRange(rating, 32, 49)) {
  starIndex = 4;
} else if (inRange(rating, 15, 32)) {
  starIndex = 5;
} else if (inRange(rating, 0, 15)) {
  starIndex = 6;
}

  const ratingRef = useRef(rating);

  useEffect(() => {
    ratingRef.current = rating;
  }, [rating]);

  useEffect(() => {
    if (rating <= 0) {
      endgameFunction(rating);
    }
  }, [rating, endgameFunction]);

  return (
    <div className="bubble-game-container">
      
      <div className="bubble-ui">
        <Timer endgameFunction={handleTimerEnd} initialSeconds={20} />
        <Stars index={starIndex} />
        <div className="score-display">Рейтинг компании: {(rating / 100 * 5).toFixed(1)}</div>
      </div>

 
      <div className="bubble-game-field" ref={containerRef}>
        <AnimatePresence>
          {circles.map((circle) => (
            <DraggableCircle
              key={circle.id}
              data={circle}
              containerHeight={containerHeight}
              removeCircle={removeCircle}
              onFall={onCircleFall}
            />
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {penaltyNotice && (
          <motion.div
            key={penaltyNotice.id}
            className="penalty-banner"
            style={{ x: "-50%", y: "-50%" }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 1.35 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <span>{penaltyNotice.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}