import React, { useState } from "react";
import "./content.css";

import natureImg from "./images/vodopad.jpg";
import cityImg from "./images/city.jpg";
import defaultImg from "./images/mountain.jpg";

export default function Content() {
  const [bg, setBg] = useState(defaultImg);
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [side, setSide] = useState("left");

  const handleSelect = (newBg, selectedCategory, panelSide) => {
    setBg(newBg);
    setCategory(selectedCategory);
    setSide(panelSide);
    setIsOpen(true);
  };

  const handleDefault = () => {
    setBg(defaultImg);
    setIsOpen(false);
  };

  return (
    <div className="main-content">
      <div
        className={`main-img ${isOpen ? `shift-${side}` : ""}`}
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="main-text">
          <h1>CaucasusTrails</h1>
          <p>Твой путь к настоящему Кавказу.</p>
          <div className="btns">
            <button
              className="child-btn"
              onClick={() => handleSelect(natureImg, "Природа", "left")}
            >
              Природа
            </button>
            <button className="child-btn" onClick={handleDefault}>
              Я не определился
            </button>
            <button
              className="child-btn"
              onClick={() => handleSelect(cityImg, "Города", "right")}
            >
              Города
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <aside key={side} className={`side-panel ${side}`}>
          <div className="group-b">
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✕
            </button>
            <h2>{category}</h2>
          </div>

          <p>{category}</p>
        </aside>
      )}
    </div>
  );
}
