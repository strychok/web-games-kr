import React, { useEffect, useState } from "react";
import { useConditionScreenLogic } from "../useGameLogic";
import { useSpriteAnimation } from "../useGameLogic";
import { playSound} from "../SoundProvider";

export function ConditionScreen({ level, roundFunction, game }) {
  const { dialogue, changeText, index } = useConditionScreenLogic(level, roundFunction);

  const animImagePath = useSpriteAnimation("/sprites/hranim", 8, 200);
  const bossAnimImagePath = useSpriteAnimation("/sprites/boss", 2, 300);
  const animTowerImagePath = useSpriteAnimation("/sprites/towersAnim", 8, 200);

  const showInteractive = (index === 11) || (index === 12);
  const showTower = (index === 4) || (index === 5) || (index === 6);

  const showHrAnimation = game === "hr" && showInteractive;
  const showTowerAnimation = game === "tower" && showTower;

  return (
    <div className="condition_screen-container">
        <div className="moving-bg"></div>
        <div className="text-wrapper">
        <img src="/sprites/blueback.png" className="text-bg" />
        <div className="condition-text">
            {dialogue}
        </div>
        </div>

      {showHrAnimation && (
        <img src={animImagePath} className="hr-animation" />
      )}

      {showTowerAnimation && (
        <img src={animTowerImagePath} className="tower-animation" />
      )}

      <img src={bossAnimImagePath} className="boss-animation" />

      <button onClick={ () => {changeText(); playSound("next")}} className="menu-btn next-btn">
        <span className="btn-text">Продолжить</span>
      </button>
    </div>
  );
}