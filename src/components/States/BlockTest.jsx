export default function Block({ width, left, top, type, text }) {
  return (
    <div
  className="tower-block"
  style={{
    width,
    left,
    top,
    background: type === "good" ? "#4b692f" : "#ab333c",
    boxShadow:
      type === "good"
        ? "inset 0 0 0 6px #121f05"
        : "inset 0 0 0 6px #3e090d",
  }}
>
      <div className="tower-corners">
        <div className="corner tl" />
        <div className="corner tr" />
        <div className="corner bl" />
        <div className="corner br" />
      </div>
      <div className={`tower-code-text ${type}`}>{text}</div>
    </div>
  );
}