import { useState, useEffect, useRef } from "react";
import { generateCharacters, getNextIndex, isCharacterValid, generateCircles } from "./gameEngine";
import { calculateOverlap } from "./gameEngine";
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

    startSpawn(height);

    const difficultyTimer = setInterval(() => {
      speedRef.current = Math.max(1200, speedRef.current - 300);

      spawnRef.current = Math.min(spawnRef.current + 1, 4);

      restartSpawn(height);
    }, 15000);

    return () => {
      clearInterval(intervalRef.current);
      clearInterval(difficultyTimer);
    };
  }, [containerRef, initialTotal, baseSpawn]);

  function startSpawn(height) {
    intervalRef.current = setInterval(() => {
      setCircles((prev) => [
        ...prev,
        ...generateCircles(height, spawnRef.current),
      ]);
    }, speedRef.current);
  }

  function restartSpawn(height) {
    clearInterval(intervalRef.current);
    startSpawn(height);
  }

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

export function useProgGameLogic() {
  const [blocks, setBlocks] = useState([
    { x: 100, width: 200, y: 0 }
  ]);

  const [current, setCurrent] = useState({
    x: 0,
    width: 200,
    direction: 1,
  });

  const [gameOver, setGameOver] = useState(false);

  const speedRef = useRef(2);
  const currentRef = useRef(current);

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setCurrent(prev => {
        const containerWidth = 400;

        let newX = prev.x + speedRef.current * prev.direction;
        const maxX = containerWidth - prev.width;

        if (newX <= 0) return { ...prev, x: 0, direction: 1 };
        if (newX >= maxX) return { ...prev, x: maxX, direction: -1 };

        return { ...prev, x: newX };
      });
    }, 16);

    return () => clearInterval(interval);
  }, [gameOver]);

  function placeBlock() {
    const prev = blocks[blocks.length - 1];
    const cur = currentRef.current;

    const overlap =
      Math.min(prev.x + prev.width, cur.x + cur.width) -
      Math.max(prev.x, cur.x);

    if (overlap <= 0) {
      setGameOver(true);
      return;
    }

    const newBlock = {
      x: cur.x,
      width: overlap,
      y: blocks.length * 40,
    };

    setBlocks(b => [...b, newBlock]);

    speedRef.current += 0.2;

    setCurrent({
      x: 0,
      width: overlap,
      direction: Math.random() > 0.5 ? 1 : -1,
    });
  }

  return {
    blocks,
    current,
    placeBlock,
    gameOver,
  };
}

export default function useGameLoop(callback) {
  const requestRef = useRef();

  const loop = (time) => {
    callback(time);
    requestRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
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