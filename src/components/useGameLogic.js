import { useState, useEffect, useRef } from "react";
import { generateCharacters, getNextIndex, isCharacterValid, generateCircles } from "./gameEngine";
import { playSound } from "./SoundProvider";

export function useGameContainerLogic(condition) {
    const [current, setCharacter] = useState(() => generateCharacters());
    const [id, setId] = useState(0);
    const [count, setCount] = useState(0);
    const [combo, setCombo] = useState(0);
    const [score, setScore] = useState(0);
    

    function checkCharacter(dir) {
      const valid = isCharacterValid(current, condition, dir);
      let newCount = count;
      let newCombo = combo;
      let newScore = score;

      if (valid) {
          newCount = count + 1;
          
          setCount(newCount);
          newCombo = combo + 1;
          setCombo(newCombo);
          newScore += 10 * (newCombo === 0 ? 1 : 1 + newCombo / 2)  
          setScore(newScore)
          playSound("positive");
          // console.log("подошел", newCount,"комбо:", newCombo,"очки:", newScore);
      } else {
          setCombo(0);
          newCombo = 0
          playSound("blocked");
          // console.log("Не подошел", combo);
      }
      const win = newCount === condition.quota;

      if (win) {
          console.log("WIN", score);
      }

      return { valid, win, newCombo, newScore };
      }

    function nextCharacter(){
        setCharacter(generateCharacters());
        setId(prev =>prev + 1);
    }
    return {
        current, 
        id, 
        checkCharacter, 
        nextCharacter, 
        count
    };
}
export function useConditionScreenLogic(level, roundFunction) {
    const [index, setIndex] = useState(0);
    const dialogue = level.dialogue;

    function changeText(){
        const nextIndex = getNextIndex(index, dialogue);
        if (nextIndex === null) {
            roundFunction();
        } else {
            setIndex(nextIndex);
        }
    }
    return {
        dialogue: dialogue[index],
        changeText, 
        index
    }
}


export const useGameLogic = (containerRef, initialTotal = 5, baseSpawn = 3) => {
  const [circles, setCircles] = useState([]);
  const [containerHeight, setContainerHeight] = useState(900);
  const [rating, setRating] = useState(100);

  const intervalRef = useRef(null);
  const speedRef = useRef(2500);
  const spawnRef = useRef(baseSpawn);

  useEffect(() => {
    if (!containerRef.current) return;

    const height = containerRef.current.clientHeight;
    setContainerHeight(height);
    setCircles(generateCircles(height, initialTotal));

    const spawnCircles = () => {
      setCircles((prev) => [
        ...prev,
        ...generateCircles(height, spawnRef.current),
      ]);
    };

    intervalRef.current = setInterval(spawnCircles, speedRef.current);

    const difficultyTimer = setInterval(() => {
      speedRef.current = Math.max(1200, speedRef.current - 300);
      spawnRef.current = Math.min(spawnRef.current + 1, 4);

      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(spawnCircles, speedRef.current);
    }, 15000);

    return () => {
      clearInterval(intervalRef.current);
      clearInterval(difficultyTimer);
    };
  }, [containerRef, initialTotal, baseSpawn]);

  const removeCircle = (id, circleData) => {
    setCircles((prev) => prev.filter((c) => c.id !== id));

    if (circleData.color === "green") {
      setRating((prev) => Math.max(prev - 5, 0));
      playSound("blocked");
    }
  };

  const handleCircleFall = (circleData) => {
    setCircles((prev) => prev.filter((c) => c.id !== circleData.id));

    if (circleData.color === "red") {
      setRating((prev) => Math.max(prev - 10, 0));
      playSound("negative");
    }
  };

  return {
    circles,
    containerHeight,
    removeCircle,
    handleCircleFall,
    rating,
  };
};

export default function useGameLoop(callback) {
  const requestRef = useRef();
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const loop = (time) => {
      callbackRef.current?.(time);
      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);
}

export function useSpriteAnimation(basePath, frameCount, speed = 200) {
  const [frameIndex, setFrameIndex] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev >= frameCount ? 1 : prev + 1));
    }, speed);

    return () => clearInterval(interval);
  }, [frameCount, speed]);

  const imagePath = `${basePath}${frameIndex}.png`;

  return imagePath;
}