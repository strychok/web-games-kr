import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { playSound } from "../SoundProvider";

export default function DraggableCircle({ data, containerHeight, removeCircle, onFall }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const hasFallen = useRef(false);

  const startY = containerHeight - data.size / 2;

  useEffect(() => {
    // if (data.color !== "red") return;

    const unsubscribe = y.onChange((currentY) => {
      if (!hasFallen.current && currentY + data.size / 2 >= containerHeight) {
        hasFallen.current = true;
        onFall(data);
      }
    });

    return () => unsubscribe();
  }, [y, containerHeight, data, onFall]);

  const handleDragEnd = (event, info) => {
    if (Math.abs(info.offset.x) > 1 || Math.abs(info.offset.y) > 1) {
      if (data.color === "red") {
        playSound("positive");
      } else {
        playSound("blocked");
      }
      removeCircle(data.id, data);
      
    } else {
      x.set(0);
      y.set(0);
    }
  };

  return (
  <motion.div
    drag
    dragMomentum
    dragElastic={0.2}
    style={{
      x,
      y,
      rotate: data.rotation,
      position: "absolute",
      left: `${data.x * 100}%`,
      translateX: "-50%",
      width: data.size,
      height: data.size,
      cursor: "grab",
    }}
    initial={{ y: startY, opacity: 0 }}
    animate={{
    y: [startY, startY - data.riseHeight, startY],
    opacity: 1,
    ...(data.color === "red" && {
      scale: [1, 1.2, 1],
    }),
  }}
    transition={{
      y: { duration: data.fallDuration, ease: "linear" },
      opacity: { duration: 0.3 },
      ...(data.color === "red" && {
        scale: {
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }),
    }}
    onDragEnd={handleDragEnd}
    exit={{
      opacity: 0,
      scale: 0.5,
      transition: { duration: 0.5, ease: "easeOut" },
    }}
  >
    <img
      src={data.sprite}
      alt={data.color}
      draggable={false}
      style={{
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        userSelect: "none",
      }}
    />
  </motion.div>
);
}