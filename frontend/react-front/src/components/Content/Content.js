import React from "react";
import { useNavigate } from "react-router-dom";
import "./content.css";

import defaultImg from "./images/mountain.jpg";
import Header from "../Header/Header.js";

export default function Content() {
  const navigate = useNavigate();
  return (
    
    <div className="main-content">
        <Header />
      <div
        className="main-img"
        style={{ backgroundImage: `url(${defaultImg})` }}
      >
        <div className="main-text">
          <h1>CaucasusTrails</h1>
          <p>Твой путь к настоящему Кавказу.</p>
          <div className="btns">
            <button className="child-btn" onClick={() => navigate("/nature")}>
              Природа
            </button>
            <button className="child-btn" onClick={() => navigate("/")}>
              Я не определился
            </button>
            <button className="child-btn" onClick={() => navigate("/cities")}>
              Города
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
