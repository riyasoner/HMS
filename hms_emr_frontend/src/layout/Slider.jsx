import React from "react";
import "./Slider.css"; // Import the CSS for the slider

const Slider = ({ content, onClose }) => {
  return (
    <div className="slider">
      <div className="slider-content">
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
        <div>{content}</div>
      </div>
    </div>
  );
};

export default Slider;
