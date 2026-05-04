import { useState } from "react";

import { StartScreen } from "../States/StartScreen";
import { ConditionScreen } from "../States/ConditionScreen";
import { EndGameScreen } from "../States/EndGameScreen";
import { GenerateCondition } from "../gameEngine";
import TowerGameContainer from "./GameTest";

export function TowerGame({exitToMenu, checkPlayed}) {
  const STATES = {
    START: "start",
    CONDITION: "condition",
    GAME: "game",
    END: "end",
  };

  const [gameState, setGameState] = useState(STATES.START);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [key, setKey] = useState(0);
  const [condition, setCondition] = useState(() =>
      GenerateCondition({
        level: 1,
        game: "tower"
      })
    );

  function StartGame() {
    setGameState(STATES.CONDITION);
  }

  function StartRound() {
    setGameState(STATES.GAME);
    checkPlayed(2);
  }

  function EndGame(finalScore) {
    setScore(finalScore);
    setGameState(STATES.END);
  }

  function RestartGame() {
    setScore(0);
    setLevel(1);

    setKey((prev) => prev + 1);
    setGameState(STATES.CONDITION);
  }

  return (
    <div className="towers-game">
      {gameState === STATES.START && (
        <StartScreen onClick={StartGame} onMenu={exitToMenu} game={"tower"}/>
      )}

      {gameState === STATES.CONDITION && (
        <ConditionScreen
          level={condition}
          game="tower"
          roundFunction={StartRound}
        />
      )}

      {gameState === STATES.GAME && (
        <TowerGameContainer
          key={key}
          endgameFunction={EndGame}
          level={level}
        />
      )}

      {gameState === STATES.END && (
        <StartScreen
          onClick={RestartGame}
          score={score}
          game={"tower"}
          onMenu={exitToMenu}
        />
      )}
    </div>
  );
}