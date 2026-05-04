import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import "./DrawAnimateCharacterStyle.css";
import { useState } from "react";
import SwipeButton from "../UI/Button";

export function DrawAnimateCharacter({ sprite, move, direction, exp, is_lie, fake_exp, handleSwipe }) {
  const [revealed, setRevealed] = useState(false);
  const displayed_exp = is_lie && !revealed ? fake_exp : exp; 

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15]);

  return (
    <div className="character_and_controls">
    {/* <SwipeButton className="direction-btn"></SwipeButton> */}
    <div className="character-wrapper">
              <motion.div className="swipe-overlay">
      <motion.img
        src="/sprites/red_arrow.png"
        className="arrow left"
        style={{
          opacity: useTransform(x, [-150, 0], [1, 0]),
          scale: useTransform(x, [-150, 0], [1.2, 0.8])
        }}
      />
      <motion.img
        src="/sprites/green_arrow.png"
        className="arrow right"
        style={{
          opacity: useTransform(x, [0, 150], [0, 1]),
          scale: useTransform(x, [0, 150], [0.8, 1.2])
        }}
      />
    </motion.div>
      <AnimatePresence mode="wait">
        <motion.div
          // key={sprite}
          className="character"

          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          dragMomentum={false} 
          style={{ x, rotate, cursor: "grab" }}
          onDragEnd={(event, info) => {
            if (move) return;
            if (!handleSwipe) return;

            if (info.offset.x > 100) {
              handleSwipe("right");
              direction === "right" || console.log("RIGHT");
            } else if (info.offset.x < -100) {
              handleSwipe("left");
              direction === "left" || console.log("LEFT");
            }
          }}

          initial={{ y: 100, opacity: 0 }}
          animate={{
            x: move ? (direction === "right" ? 300 : -300) : 0,
            y: 0,
            opacity: 1,
          }}
          exit={{
            x: direction === "right" ? 300 : -300,
            opacity: 0,
            transition: { duration: 0.5 },
          }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="exp-label"
            onClick={() => {
              if (is_lie) setRevealed(true);
            }}
            animate={
              is_lie && revealed
                ? { y: 200, opacity: 0.5, rotate: 45}
                : { y: 0, opacity: 1, rotate: 0}
            }
            transition={{ duration: 0.5 }}
          >
            <span className="table_text">{displayed_exp}</span>
          </motion.div>
          {is_lie && revealed && (
            <motion.div
              className="exp-label real"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: -20 }}
            >
              <span className="table_text">{exp}</span>
              
            </motion.div>
          )}
          <img
            src={sprite}
            alt="character"
            draggable={false}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
    {/* <SwipeButton className="direction-btn"></SwipeButton> */}
    </div>
  );
}
