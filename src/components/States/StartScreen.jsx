import { useEffect, useState } from "react";
import { playSound } from "../SoundProvider";

export function StartScreen({ onClick, score, onMenu, hrTimeout, game}) {
  const [bestScore, setBestScore] = useState(null);
  const storageKey = `bestScore_${game}`;

useEffect(() => {
  const saved = sessionStorage.getItem(storageKey);

  if (saved !== null) {
    const parsed = Number(saved);
    setBestScore(isNaN(parsed) ? 0 : parsed);
  } else {
    setBestScore(0);
  }
}, [storageKey]);

useEffect(() => {
  if (score != null) {
    setBestScore((prev) => {
      const safePrev = prev ?? 0;
      const newBest = Math.max(safePrev, score);

      sessionStorage.setItem(storageKey, newBest);
      return newBest;
    });
  } 
}, [score, storageKey]);

  return (
    <div className="menu-screen">
        <div className="moving-bg"></div>
        {score != null && (
        <div className="text-wrapper">
            <img src="/sprites/blueback.png" className="text-bg" />
            <div className="condition-text score-block">
                <span className="">Cчет: {score}</span>
                {bestScore != null && <span>Рекорд: {bestScore}</span>}
            </div>
        </div>
        )}
        {hrTimeout === true && (
        <div className="text-wrapper">
            <img src="/sprites/blueback.png" className="text-bg" />
            <div className="condition-text score-block">
                <span className="">Время вышло!</span>
                {bestScore != null && <span>Рекорд: {bestScore}</span>}
            </div>
        </div>
        )}
      <button onClick={()=>{onClick(); playSound("positive")}} className="menu-btn">
        <img src="/sprites/mainbutton.png"/>
        {score != null && (
            <span className="btn-text">Рестарт</span>
        )}
        {score == null && (
            <span className="btn-text">Старт</span>
        )}
      </button>

      <button onClick={() => {onMenu(); playSound("click")}} className="menu-btn secondary">
        <img src="/sprites/mainbutton.png"/>
        <span className="btn-text">Главное меню</span>
      </button>

    </div>
  );
}