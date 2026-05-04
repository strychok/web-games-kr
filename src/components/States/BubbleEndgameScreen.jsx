export function BubbleEndGameScreen({ onRestart, score }) {
    function inRange(value, min, max) {
        return value >= min && value <= max;
    }
    console.log(score);
    let text = "Победа"
    if(inRange(score, 80, 100)) {
        text = "Молодец 5 звезд"
    } else if(inRange(score, 66, 83)) {
        text = "4 звезды ты норм"
    } else if(inRange(score, 49, 66)) {
        text = "3 звезды ты норм"
    } else if(inRange(score, 32, 49)) {
        text = "2 звезды ты норм"
    } else if(inRange(score, 15, 32)) {
        text = "1 звезды ты норм"
    }else if(inRange(score, 0, 15)) {
        text = "бездарность"
    }
  return (
    <div>
      <h1>Конец игры</h1>
      <span>{text}</span>
      <button onClick={onRestart}>Продолжить</button>
    </div>
  );
}