import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

export function Stars({ index }) {
  const controls = useAnimation();
  const starsImagePath = `/sprites/stars${index}.png`;

  useEffect(() => {
    controls.start({
      scale: [1, 1.7, 1],
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    });
  }, [index, controls]);

  return (
    <div className="star-wrapper">
      <motion.img
        src={starsImagePath}
        className="star-image"
        animate={controls}
        initial={{ scale: 1 }}
      />
    </div>
  );
}