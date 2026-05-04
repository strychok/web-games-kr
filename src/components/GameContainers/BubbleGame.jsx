import { useState } from "react";
import BubbleGameContainer from "../States/BubbleGameContainer";
import { EndGameScreen } from "../States/EndGameScreen";
import { GenerateCondition } from "../gameEngine";
import { StartScreen } from "../States/StartScreen";
import {BubbleConditionScreen} from "../States/BubbleConditionScreen";
import {BubbleEndGameScreen} from "../States/BubbleEndgameScreen";
import "./BubbleGame.css";

export function BubbleGame({exitToMenu, checkPlayed}) {
  const STATES = {
    START: "start",
    CONDITION: "condition",
    GAME: "game",
    END: "end",
  };

  const [gameState, setGameState] = useState(STATES.START);
  const [condition, setCondition] = useState(() =>
    GenerateCondition({
      level: 1,
      game: "bubble"
    })
  );
  const [level, setLevel] = useState(1);
  const [key, setKey] = useState(0);
  const [score, setscore] = useState(0);

  function StartGame() {

    setCondition(condition);
    setGameState(STATES.CONDITION);
  }


  function StartRound() {
    setGameState(STATES.GAME);
    checkPlayed(0);
  }
  function EndGame(rating) {
    setscore(rating);
    console.log("HHFHIJSDFJKHD ", rating)
    setGameState(STATES.END);
  }

  function RestartGame() {
    const newCondition = GenerateCondition({
      level: 1,
      game: "bubble",
    });

    setKey((prev) => prev + 1);
    setCondition(newCondition);
    setGameState(STATES.CONDITION);
  }
  console.log(gameState);

  return (
    <div className="bubble-game">
      
      {gameState === STATES.START && (
        <StartScreen onClick={StartGame} onMenu={exitToMenu} game={"bubble"}/>
      )}

      {gameState === STATES.CONDITION && (
        <BubbleConditionScreen
          level={condition}
          roundFunction={StartRound}
          game="bubble"
        />
      )}

      {gameState === STATES.GAME && (
        <BubbleGameContainer
          key={key}
          endgameFunction={EndGame}
        />
      )}

      {gameState === STATES.END && (
        <StartScreen onClick={RestartGame} score={score} onMenu={exitToMenu} game={"bubble"}/>
      )}

    </div>
  );
}