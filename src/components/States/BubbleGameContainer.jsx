import { useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useGameLogic } from "../useGameLogic";
import "./Bubble.css";
import DraggableCircle from "./DragBubble";
import { Timer } from "../UI/Timer";
import { Stars } from "../UI/Stars";

export default function BubbleGameContainer({ endgameFunction }) {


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
        <div className="score-display">Rating: {rating /100 * 5}</div>
      </div>

 
      <div className="bubble-game-field" ref={containerRef}>
        <AnimatePresence>
          {circles.map((circle) => (
            <DraggableCircle
              key={circle.id}
              data={circle}
              containerHeight={containerHeight}
              removeCircle={removeCircle}
              onFall={handleCircleFall}
            />
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}