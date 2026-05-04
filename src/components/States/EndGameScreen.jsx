export function EndGameScreen({ onRestart, result, score }) {
  return (
    <div className="end_screen-container">
      {result === "fail" && <h1>Проигрыш!</h1>}
      {result === "win" && <div className="final-score-container"><h1>Победа!</h1><span>{score}</span></div>}
      <button onClick={onRestart} className="menu-btn">
      <span className="btn-text">Рестарт</span>
      <img src="/sprites/mainbutton.png"/>  
      </button>
    </div>
  );
}