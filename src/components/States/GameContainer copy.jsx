import "./GameContainer.css";
import { useState, useEffect } from "react";
import { useGameContainerLogic } from "../useGameLogic";
import SwipeButton from "../UI/Button";
import { DrawAnimateCharacter } from "../Person/DrawAnimateCharacter";
import { Timer } from "../UI/Timer";
import { Ui } from "../UI/BottomMenu";
import Score from"../UI/Score";

import { motion, AnimatePresence } from "framer-motion";
import { EndGameScreen } from "./EndGameScreen";


export default function GameContainer({condition, endgameFunction, wingameFunction}) {  
  // console.log(endgameFunction);
  // console.log(wingameFunction);
  const [direction, setDirection] = useState(0);
  const [move, setMove] = useState(false);
  const [score, setScore] = useState(0);
  const [comboIndex, setComboIndex] = useState(0);
  // const flame_image_path = `/sprites/flame${comboIndex}.png`;
  const levelCondition = condition["condition"];
  const [comboVisible, setComboVisible] = useState(false);
  const [comboValue, setComboValue] = useState(0);

  const [showDialogue, setShowDialogue] = useState(false);
  const [text, setText] = useState("");
  const phrases = [
  "Мы свяжемся с вами.",
  "Спасибо, мы сообщим позже.",
  "Уточним детали и свяжемся.",
  "Благодарим за время.",
  "Решение будет сообщено.",
  "Мы обсудим и вернёмся.",
  "Спасибо за встречу.",
  "Свяжемся после обсуждения.",
  "Ожидайте обратной связи.",
  "Спасибо за интерес к нам."
];

  const  {current, id, checkCharacter, nextCharacter, count} = useGameContainerLogic(levelCondition);

  function handleSwipe(dir) {
    if (move) return;

    const { win, newCombo, newScore } = checkCharacter(dir);

    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setText(randomPhrase);
    setShowDialogue(true);

    setTimeout(() => {
      setShowDialogue(false);
    }, 700);
    setScore(newScore);
    if (newCombo > 3 && newCombo <=6){
      setComboIndex(0);
      setComboVisible(true);
    } else if (newCombo > 6){
      setComboIndex(1);
    }else if (newCombo > 9 ) {
      setComboIndex(2);
    } else if (newCombo <=3){
      setComboIndex(0);
      setComboVisible(false);
    }
    setComboValue(newCombo);
    // console.log(newCombo, comboIndex)


    if (win) {
        endgameFunction(score);
        console.log(score);
    }
    setDirection(dir);
    setMove(true);

    setTimeout(() => {
        nextCharacter();
        setDirection(0);
        setMove(false);
      }, 600);
  }

  return (
    <div className="main">
      <div className="ui-wrapper">
        <img src="/sprites/ui.png" className="ui-img"></img>
        <span className="score-text">Время:</span>
        <Timer endgameFunction={endgameFunction}></Timer>
        <Score score={score} comboIndex={comboIndex} success={count} quota={levelCondition.quota} comboVisible={comboVisible} combo={comboValue}></Score>
      </div>
      <div className="game-container">
        {/* <SwipeButton onClick={() => handleSwipe("left")} /> */}
        <DrawAnimateCharacter
          key={id}
          sprite={current.sprite["path"]}
          move={move}
          direction={direction}
          exp={current.experience}
          is_lie={current.is_lie}
          fake_exp={current.fake_exp}
          handleSwipe={handleSwipe}
        ></DrawAnimateCharacter>
        <AnimatePresence>
        {showDialogue && (
          <motion.div
            className="dialogue"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <img src="/sprites/dialogue.png" alt="dialogue" />
            <span className="dialogue-text">{text}</span>
          </motion.div>
        )}
      </AnimatePresence>
        <img src="/sprites/front.png"></img>
      </div>
      {/* <Ui personExperience={current.experience} success={count} quota={levelCondition.quota}></Ui> */}
    </div>
  );
};

