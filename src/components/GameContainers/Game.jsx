import GameContainer from "../States/GameContainer copy";
import { useState } from "react";
import { StartScreen } from "../States/StartScreen";
import { ConditionScreen } from "../States/ConditionScreen";
import { GenerateCondition } from "../gameEngine";
import { EndGameScreen } from "../States/EndGameScreen";
import "./Game.css"
// import Game from "../States/BubbleGameContainer";

export function HrGame({exitToMenu, checkPlayed}){
    const [score, setScore] = useState(0);
    const [hrTimeout, setHrTimeout] = useState(false);
    const STATES = {
    START: "start",
    CONDITION: "condition",
    GAME: "game",
    END: "end",
    WIN: "win"
    };
    const [condition, setCondition] = useState(0);
    
    const [gameState, setGameState] = useState(STATES.START);
    const [level, setLevel] = useState(1);
    console.log(gameState);

    function RestartGame() {
    const nextLevel = level;

    setLevel(nextLevel);
    setCondition(GenerateCondition({ level: nextLevel, game: "hr" }));
    setGameState(STATES.CONDITION);
    }

    function StartGame() {
    setCondition(GenerateCondition({level, game:"hr"}));
    setGameState(STATES.CONDITION);
    }

    function StartRound() {
    setGameState(STATES.GAME);
    checkPlayed(1);
    console.log(checkPlayed);
    }

    function EndGame(rating, hrTimeout) {
    setScore(rating);
    console.log(rating, score);
    setHrTimeout(hrTimeout);
    setGameState(STATES.END);
    }
    function WinGame(){
    setGameState(STATES.WIN)
    }

    return (
  <div className="game">

    {gameState === "start" && (
      <StartScreen onClick={StartGame} onMenu={exitToMenu} game={"hr"}/>
    )}

    {gameState === "condition" && (
      <ConditionScreen
        level={condition}
        roundFunction={StartRound}
        game={"hr"}
      />
    )}

    {gameState === "game" && (
      <GameContainer
        condition={condition}
        endgameFunction={EndGame}
        wingameFunction={WinGame}
      />
    )}

    {gameState === "end" && (
    <StartScreen onClick={RestartGame} score={score} hrTimeout={hrTimeout} onMenu={exitToMenu} game={"hr"}/>
    )}

  </div>
);
}