import React, { useState } from "react";
import "./content.css";

import natureImg from "./images/vodopad.jpg";
import cityImg from "./images/city.jpg";
import defaultImg from "./images/mountain.jpg";

export default function Content() {
  const [bg, setBg] = useState(defaultImg);

  return (
    <div className="main-content">
      <div className="main-img" style={{ backgroundImage: `url(${bg})` }}>
        <span className="main-text">
          <h1>CaucasusTrails</h1>
          <p>Твой путь к настоящему Кавказу.</p>
          <div className="btns">
            <button className="child-btn" onClick={() => setBg(natureImg)}>Природа</button>
            <button className="child-btn" onClick={() => setBg(defaultImg)}>Я не определился</button>
            <button className="child-btn" onClick={() => setBg(cityImg)}>Города</button>
          </div>
        </span>
      </div>
    </div>
  );
}