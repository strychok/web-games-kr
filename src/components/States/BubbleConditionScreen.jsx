import React, { useState, useEffect } from "react";
import { useConditionScreenLogic, useSpriteAnimation } from "../useGameLogic";
import { StaticBubble } from "./StaticBubble";
import "./BubbleConditionStyle.css";
import { playSound } from "../SoundProvider";

function SpriteImage({ basePath, frameCount, speed = 200, className, alt = "sprite" }) {
  const imagePath = useSpriteAnimation(basePath, frameCount, speed);
  return <img src={imagePath} className={className} alt={alt} />;
}

export function BubbleConditionScreen({ level, roundFunction }) {
  const { dialogue, changeText, index } = useConditionScreenLogic(level, roundFunction);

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
        <img src="/sprites/blueback.png" className="text-bg" alt="dialogue background" />
        <div className="condition-text">
          {dialogue}
        </div>
      </div>

      {showInteractive && (
        <SpriteImage basePath="/sprites/slideAnim" frameCount={4} speed={200} className="stars-animation" alt="stars tutorial animation" />
      )}
      {showBubble && (
        <StaticBubble onDisappear={() => setBtnVisible(true)} />
      )}

      <SpriteImage basePath="/sprites/boss" frameCount={2} speed={300} className="boss-animation" alt="boss animation" />

      {btnVisible && (
        <button onClick={() => { changeText(); playSound("next"); }} className="menu-btn next-btn">
          <span className="btn-text">Продолжить</span>
        </button>
      )}
    </div>
  );
}