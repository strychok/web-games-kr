import { useProgGameLogic } from "../useGameLogic";

export default function ProgGameContainer({ endgameFunction }) {
  const { blocks, current, placeBlock, gameOver } = useProgGameLogic();

  if (gameOver) {
    endgameFunction();
  }

  return (
    <div className="prog-container" onClick={placeBlock}>
      {blocks.map((block, i) => (
        <div
          key={i}
          className="block"
          style={{
            width: block.width,
            left: block.x - block.width / 2,
            bottom: block.y,
          }}
        />
      ))}

      <div
        className="block active"
        style={{
          width: current.width,
          left: current.x - current.width / 2,
          bottom: blocks.length * 40,
        }}
      />
    </div>
  );
}