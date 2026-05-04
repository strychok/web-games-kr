import React, { useState, useRef } from "react";
import Block from "../States/BlockTest";
import useGameLoop from "../useGameLogic";
import "./TestStyle.css";
import { EndGameScreen } from "../States/EndGameScreen";
import { playSound } from "../SoundProvider";

const BLOCK_HEIGHT = 48;
const MIN_SPEED = 4;
const MAX_SPEED = 6;
const BUG_LEVELS = [5, 10, 15];

export default function TowerGameContainer({endgameFunction}) {
  const containerRef = useRef(null);
  const getGameWidth = () => containerRef.current?.offsetWidth || 390;

  const [blocks, setBlocks] = useState([
    {
      width: 200,
      left: 100,
      top: 0,
      type: "good",
      text: getRandomCode(),
    },
  ]);

  const [current, setCurrent] = useState({
    width: 200,
    left: -200,
    top: BLOCK_HEIGHT,
    dir: 1,
    speed: getRandomSpeed(),
    type: "good",
    text: getRandomCode(),
  });

  const [running, setRunning] = useState(true);
  const [fixedBugs, setFixedBugs] = useState([false, false, false]);
  const [score, setScore] = useState(0);

  const getFixedBugsCount = () => fixedBugs.filter(Boolean).length;
  const currentRef = useRef(current);
  currentRef.current = current;

  useGameLoop(() => {
    if (!running) return;

    setCurrent((prev) => {
      const GAME_WIDTH = getGameWidth();
      let nextLeft = prev.left + prev.speed * prev.dir;

      if (nextLeft + prev.width < 0 || nextLeft > GAME_WIDTH) {
        if (prev.type === "bad") {
          const dir = Math.random() > 0.5 ? 1 : -1;
          const width = prev.width;
          const startLeft = dir === 1 ? -width : GAME_WIDTH;

          const newType = Math.random() < 0.6 ? "good" : "bad";

          return {
            ...prev,
            left: startLeft,
            dir,
            type: newType,
            text: newType === "bad" ? getErrorCode() : getRandomCode(),
          };
        }

        setRunning(false);
        endgameFunction(getFixedBugsCount());
        return prev;
      }

      return {
        ...prev,
        left: nextLeft,
      };
    });
  });

  const placeBlock = () => {
    if (!running) return;

    const last = blocks[blocks.length - 1];
    const curr = currentRef.current;

    if (curr.type === "bad") {
      playSound("error");
      setRunning(false);
      endgameFunction(getFixedBugsCount());
      return;
    }
    playSound("next");

    const left = Math.max(curr.left, last.left);
    const right = Math.min(curr.left + curr.width, last.left + last.width);

    const overlap = right - left;

    if (overlap <= 0) {
      setRunning(false);
      playSound("error");
      endgameFunction(getFixedBugsCount());
      return;
    }

    const newBlock = {
      width: overlap,
      left: left,
      top: last.top + BLOCK_HEIGHT,
      type: "good",
      text: curr.text,
    };

    setBlocks((prev) => {
      const updated = [...prev, newBlock];
      const newHeight = updated.length;

      setFixedBugs((prevBugs) => {
        const updatedBugs = [...prevBugs];

        BUG_LEVELS.forEach((level, index) => {
          if (newHeight >= level && !updatedBugs[index]) {
            updatedBugs[index] = true;
            setScore((s) => s + 1);
            playSound("positive");
          }
        });

        const fixedCount = updatedBugs.filter(Boolean).length;

        if (fixedCount === 3) {
          endgameFunction(fixedCount);
        }

        return updatedBugs;
      });

      return updated;
    });

    const GAME_WIDTH = getGameWidth();
    const dir = Math.random() > 0.5 ? 1 : -1;
    const type = Math.random() < 0.7 ? "good" : "bad";

    const startLeft = dir === 1 ? -overlap : GAME_WIDTH;

    setCurrent({
      width: overlap,
      left: startLeft,
      top: newBlock.top + BLOCK_HEIGHT,
      dir,
      speed: getRandomSpeed(),
      type,
      text: type === "bad" ? getErrorCode() : getRandomCode(),
    });
  };

  return (
    <div className="towers-wrapper">
      <div
        className="towers-game-container"
        onClick={placeBlock}
        ref={containerRef}
      >
        {BUG_LEVELS.map((level, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: level * BLOCK_HEIGHT,
              left: 0,
              width: "100%",
              height: 40,
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "100%",
                height: 6,
                opacity: 0.4,
                background: fixedBugs[i] ? "#6796ca" : "#3e090d",
              }}
            />

            <img
              src={fixedBugs[i] ? "/sprites/bug2.png" : "/sprites/bug1.png"}
              alt="bug"
              style={{
                width: 96,
                position: "absolute",
                top: "-96px",
                left: "0px",
                opacity: fixedBugs[i] ? 1 : 0.4,
              }}
            />
          </div>
        ))}

        {blocks.map((b, i) => (
          <Block key={i} {...b} />
        ))}

        {running && <Block {...current} />}
      </div>
    </div>
  );
}

function getRandomSpeed() {
  return Math.random() * (MAX_SPEED - MIN_SPEED) + MIN_SPEED;
}

function getRandomCode() {
  const lines = [
    "const x = Math.random();",
    "if (isReady) return true;",
    "for (let i = 0; i < n; i++) {}",
    "function update() {}",
    "setState(prev => prev + 1);",
    "while(true) {}",
    "fetch('/api/data')",
    "let speed = base * 1.2;",
    "if (overlap <= 0) gameOver();",
    "requestAnimationFrame(loop);",
    "const block = new Block();",
    "state.running = false;",
  ];

  return lines[Math.floor(Math.random() * lines.length)];
}
function getErrorCode() {
  const lines = [
    "ERROR ERROR ERROR",
    "CRITICAL FAILURE",
  ];

  return lines[Math.floor(Math.random() * lines.length)];
}