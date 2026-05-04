import React, { useState, useEffect } from "react";
import { useConditionScreenLogic, useSpriteAnimation } from "../useGameLogic";
import { StaticBubble } from "./StaticBubble";
import "./BubbleConditionStyle.css";
import { playSound } from "../SoundProvider";

export function BubbleConditionScreen({ level, roundFunction }) {
  const { dialogue, changeText, index } = useConditionScreenLogic(level, roundFunction);
  const starsImagePath = useSpriteAnimation("/sprites/slideAnim", 4, 200);
  const bossAnimImagePath = useSpriteAnimation("/sprites/boss", 2, 300);

  const showInteractive = index === 6;
  const showBubble = index === 7;

  const [btnVisible, setBtnVisible] = useState(true);

  useEffect(() => {
    if (index === 7) {
      setBtnVisible(false);
    } else {
      setBtnVisible(true);
    }
  }, [index]);

  return (
    <div className="bubble-condition-screen">
      <div className="moving-bg"></div>

      <div className="text-wrapper">
        <img src="/sprites/blueback.png" className="text-bg" />
        <div className="condition-text">
          {dialogue}
        </div>
      </div>

      {showInteractive && (
        <>
          <img src={starsImagePath} className="stars-animation" />
          <div className="bubble-demo">
            {/* <StaticBubble onDisappear={() => setBtnVisible(true)} /> */}
          </div>
        </>
      )}
      {showBubble && (
        <StaticBubble onDisappear={() => setBtnVisible(true)} />
      )}

      <img src={bossAnimImagePath} className="boss-animation" />

      {btnVisible && (
        <button onClick={() => {changeText(); playSound("next");}} className="menu-btn next-btn">
          {/* <img src="/sprites/mainbutton.png" /> */}
          <span className="btn-text">Продолжить</span>
        </button>
      )}
      {/* {!btnVisible && <span className="menu-btn next-btn test">Попробуй!</span>} */}
    </div>
  );
}