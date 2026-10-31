import { useState } from "react";
import "./App.css";

import { playSound} from "./components/SoundProvider";
import { HrGame } from "./components/GameContainers/Game";
import { BubbleGame } from "./components/GameContainers/BubbleGame";
import { TowerGame } from "./components/GameContainers/TowerGame";
import { useSpriteAnimation } from "./components/useGameLogic";

function MenuSprite() {
  const menuImagePath = useSpriteAnimation('/sprites/bki', 12, 100);
  return <img src={menuImagePath} alt="logo" />;
}

function App() {
  const [activeGame, setActiveGame] = useState(null);
  const goToMenu = () => setActiveGame(null);

  const [gamesPlayed, setGamesPlayed] = useState([false, false, false]);
  const [isShaking, setIsShaking] = useState(false);

  function handleSecretClick() {
    const allUnlocked = gamesPlayed.every(Boolean);

    if (!allUnlocked) {
      setIsShaking(true);
      playSound("blocked");
      setTimeout(() => setIsShaking(false), 400);
    } else {
      playSound("positive");
      window.location.href = "https://fbki.isu.ru/";
    }
  }

  function checkPlayed(ind) {
    setGamesPlayed(prev =>
      prev.map((item, i) => (i === ind ? true : item))
    );
  }

  const renderGame = () => {
    switch (activeGame) {
      case "bubble":
        return <BubbleGame exitToMenu={goToMenu} checkPlayed={checkPlayed}/>;
      case "hr":
        return <HrGame exitToMenu={goToMenu} checkPlayed={checkPlayed}/>;
      case "tower":
        return <TowerGame exitToMenu={goToMenu} checkPlayed={checkPlayed}/>;
      default:
        return null;
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app">
        {!activeGame ? (
          <div className="menu">
  <div className="moving-bg"></div>

  <div className="menu-grid">
    <div className="menu_image-wrapper">
      <MenuSprite />
    </div>

    <div className="menu-item right">
      <img src="/sprites/red2.png" alt="marketing decor" className="menu-decor right-img" />
      <button onClick={() => {playSound("positive");
    setActiveGame("bubble");}} className="menu-btn">
        <span className="btn-text">Маркетолог</span>
        <img src="/sprites/mainbutton.png" alt="Bubble" className="small"/>
      </button>
    </div>

    <div className="menu-item left">
      <img src="/sprites/manmini.png" alt="hr decor" className="menu-decor left-img" />
      <button onClick={() =>{playSound("positive"); setActiveGame("hr");}} className="menu-btn">
        <span className="btn-text">HR</span>
        <img src="/sprites/mainbutton.png" alt="HR" className="small"/>
      </button>
    </div>

    <div className="menu-item right">
      <img src="/sprites/towmini.png" alt="programmer decor" className="menu-decor right-img" />
      <button onClick={() =>{playSound("positive"); setActiveGame("tower")}} className="menu-btn">
        <span className="btn-text">Программист</span>
        <img src="/sprites/mainbutton.png" alt="Tower" className="small"/>
      </button>
    </div>

    <div className="secret-grid-item">
      <button
        className={`secret-btn ${isShaking ? "shake" : ""}`}
        onClick={handleSecretClick}
      >
        <img src="/sprites/secretbutton.png" alt="secret button" className="secret-btn-img" />

        <div className="secret-inner">
          <div className="secret-moving-bg"></div>
        </div>

        <div className="locks">
          <img src={gamesPlayed[0] ? "/sprites/lock2.png" : "/sprites/lock1.png"} alt="lock 1" />
          <img src={gamesPlayed[1] ? "/sprites/lock2.png" : "/sprites/lock1.png"} alt="lock 2" />
          <img src={gamesPlayed[2] ? "/sprites/lock2.png" : "/sprites/lock1.png"} alt="lock 3" />
        </div>
      </button>
    </div>
  </div>
</div>
        ) : (
          <>
            <button
              className="back-btn"
              onClick={() => {setActiveGame(null); playSound("click")}}
            >
              ←
            </button>

            {renderGame()}
          </>
        )}
      </div>
    </div>
  );
}

export default App;