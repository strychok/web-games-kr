import React from "react";
import { useConditionScreenLogic, useSpriteAnimation } from "../useGameLogic";
import { playSound } from "../SoundProvider";

function SpriteImage({ basePath, frameCount, speed = 200, className, alt = "sprite" }) {
  const imagePath = useSpriteAnimation(basePath, frameCount, speed);
  return <img src={imagePath} className={className} alt={alt} />;
}

export function ConditionScreen({ level, roundFunction, game }) {
  const { dialogue, changeText, index } = useConditionScreenLogic(level, roundFunction);

  const showInteractive = (index === 11) || (index === 12);
  const showTower = (index === 4) || (index === 5) || (index === 6);

  const showHrAnimation = game === "hr" && showInteractive;
  const showTowerAnimation = game === "tower" && showTower;

  return (
    <div className="condition_screen-container">
      <div className="moving-bg"></div>
      <div className="text-wrapper">
        <img src="/sprites/blueback.png" className="text-bg" alt="dialogue background" />
        <div className="condition-text">
          {dialogue}
        </div>
      </div>

      {showHrAnimation && (
        <SpriteImage basePath="/sprites/hranim" frameCount={8} speed={200} className="hr-animation" alt="hr animation" />
      )}

      {showTowerAnimation && (
        <SpriteImage basePath="/sprites/towersAnim" frameCount={8} speed={200} className="tower-animation" alt="tower animation" />
      )}

      <SpriteImage basePath="/sprites/boss" frameCount={2} speed={300} className="boss-animation" alt="boss animation" />

      <button onClick={() => { changeText(); playSound("next"); }} className="menu-btn next-btn">
        <span className="btn-text">Продолжить</span>
      </button>
    </div>
  );
}