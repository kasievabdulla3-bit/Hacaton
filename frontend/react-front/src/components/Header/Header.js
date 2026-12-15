import React from "react";
import { useNavigate } from "react-router-dom";
import "./header.css";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header>
      <div className="logo" onClick={() => navigate("/")}>
        CaucasusTrails
      </div>
      <div className="nav"></div>
      <div className="ex" onClick={() => navigate("/login")}>
        <p>Вход</p>
      </div>
    </header>
  );
}
