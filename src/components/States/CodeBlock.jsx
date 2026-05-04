export default function CodeBlock({ block, isActive }) {
  return (
    <div
      className={`block ${isActive ? "active" : ""}`}
      style={{
        position: "absolute",
        width: block.width,
        left: block.x,
        bottom: block.y ?? 0,
      }}
    >
      <span className="code-text">{block.code}</span>
    </div>
  );
}