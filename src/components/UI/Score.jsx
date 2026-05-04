import React from "react";
import "./Score.css";
import { motion } from "framer-motion";

const Score = ({ score, comboIndex, success, quota, comboVisible, combo }) => {
  const flame_image_path = `/sprites/flame${comboIndex}.png`;

  return (
    <div className="score-container">
      <div className="score-text-container">
        <span className="score-text">Премия:</span>
        <motion.span key={score}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.7, 1] }}
          transition={{ duration: 0.3 }}
          className="score-text">{score}</motion.span>
      </div>
      <div className="quota-text-container">
        <motion.span
          key={success}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.7, 1] }}
          transition={{ duration: 0.3 }} 
          className="score-header">{success}/{quota}</motion.span>
        <div className="flame_image-wrapper" style={{ visibility: comboVisible ? "visible" : "hidden" }}>
          <img src={flame_image_path} className="flame_image" alt="flame"/>
          <span className="combo-text">{combo}x</span>
        </div>
      </div>
      
      <span className="score-text"></span>
      {/* <div className="flame_image-wrapper">
        <img src={flame_image_path} className="flame_image" alt="flame" />
        <span className="score-text">{score}</span>
      </div> */}
    </div>
  );
};

export default Score