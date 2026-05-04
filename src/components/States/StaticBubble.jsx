import { motion, useMotionValue, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function StaticBubble({ onDisappear }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [visible, setVisible] = useState(true);

  const handleDragEnd = (event, info) => {
    if (Math.abs(info.offset.x) > 1 || Math.abs(info.offset.y) > 1) {
      setVisible(false);
      onDisappear?.();
    } else {
      x.set(0);
      y.set(0);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          drag
          dragElastic={0.2}
          style={{
            x,
            y,
            position: "absolute",
            top: "50%",
            left: "50%",
            translateX: "-50%",
            translateY: "-50%",
            width: 96,
            height: 96,
            zIndex: 20
          }}
          onDragEnd={handleDragEnd}
          exit={{
            opacity: 0,
            scale: 0.5,
            transition: { duration: 0.3 }
          }}
        >
          <img
            src="/sprites/red2.png"
            alt="bubble"
            draggable={false}
            style={{
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              userSelect: "none"
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}