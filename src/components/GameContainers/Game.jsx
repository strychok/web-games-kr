import GameContainer from "../States/GameContainer";
import { useState } from "react";
import { StartScreen } from "../States/StartScreen";
import { ConditionScreen } from "../States/ConditionScreen";
import { GenerateCondition } from "../gameEngine";
import "./Game.css";

const STATES = {
  START: "start",
  CONDITION: "condition",
  GAME: "game",
  END: "end",
  WIN: "win"
};

export function HrGame({ exitToMenu, checkPlayed }) {
  const [score, setScore] = useState(0);
  const [hrTimeout, setHrTimeout] = useState(false);
  const [condition, setCondition] = useState(() => GenerateCondition({ level: 1, game: "hr" }));
  const [gameState, setGameState] = useState(STATES.START);
  const [level, setLevel] = useState(1);

  function RestartGame() {
    setScore(0);
    setHrTimeout(false);
    setLevel(1);
    setCondition(GenerateCondition({ level: 1, game: "hr" }));
    setGameState(STATES.CONDITION);
  }

  function StartGame() {
    setCondition(GenerateCondition({ level, game: "hr" }));
    setGameState(STATES.CONDITION);
  }

  function StartRound() {
    setGameState(STATES.GAME);
    checkPlayed(1);
  }

  function EndGame(rating, hrTimeoutFlag = false) {
    setScore(rating);
    setHrTimeout(hrTimeoutFlag);
    setGameState(STATES.END);
  }

  function WinGame(rating) {
    setScore(rating);
    setGameState(STATES.WIN);
  }

  return (
    <div className="game">
      {gameState === STATES.START && (
        <StartScreen onClick={StartGame} onMenu={exitToMenu} game="hr" />
      )}

      {gameState === STATES.CONDITION && (
        <ConditionScreen
          level={condition}
          roundFunction={StartRound}
          game="hr"
        />
      )}

      {gameState === STATES.GAME && (
        <GameContainer
          condition={condition}
          endgameFunction={EndGame}
          wingameFunction={WinGame}
        />
      )}

      {(gameState === STATES.END || gameState === STATES.WIN) && (
        <StartScreen
          onClick={RestartGame}
          score={score}
          hrTimeout={hrTimeout}
          onMenu={exitToMenu}
          game="hr"
        />
      )}
    </div>
  );
}