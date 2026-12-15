import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./header.css";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  // Проверяем авторизацию при загрузке и при смене страницы
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("user");
      setUser(savedUser ? JSON.parse(savedUser) : null);
    } catch {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header>
      <div className="logo" onClick={() => navigate("/")}>
        CaucasusTrails
      </div>

      <div className="nav"></div>

      {user ? (
        <div className="profile-box">
          <div className="ex profile-btn" >
            <span className="profile-avatar">
              {(user.name || user.call_number || "П")[0].toUpperCase()}
            </span>
            <p>{user.name || user.call_number || "Профиль"}</p>
          </div>

          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
            title="Выйти из аккаунта"
          >
            Выйти
          </button>
        </div>
      ) : (
        <div className="ex" onClick={() => navigate("/login")}>
          <p>Вход</p>
        </div>
      )}
    </header>
  );
}
