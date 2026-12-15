import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./authPage.css";
import bgImg from "../components/Content/images/mountain.jpg";

export default function AuthPage({ initialMode = "login" }) {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(initialMode === "register");

  const [formData, setFormData] = useState({
    name: "",
    call_number: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setIsRegister(initialMode === "register");
    setError("");
  }, [initialMode]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const toggleMode = () => {
    setError("");
    const nextIsRegister = !isRegister;
    setIsRegister(nextIsRegister);
    navigate(nextIsRegister ? "/register" : "/login", { replace: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = isRegister
      ? "http://localhost:8000/api/auth/register"
      : "http://localhost:8000/api/auth/login";

    const payload = isRegister
      ? {
          name: formData.name,
          call_number: formData.call_number,
          password: formData.password,
        }
      : {
          call_number: formData.call_number,
          password: formData.password,
        };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || data.message || "Ошибка авторизации");
      }

      // Сохраняем данные пользователя только после успешного ответа сервера
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: formData.name,
          call_number: formData.call_number,
          ...data,
        })
      );

      navigate("/");
    } catch (err) {
      setError(err.message || "Не удалось подключиться к серверу");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ backgroundImage: `url(${bgImg})` }}>
      <button className="auth-back-btn" onClick={() => navigate("/")}>
        ← На главную
      </button>

      <div className="auth-card">
        <h2 className="auth-title">
          {isRegister ? "Регистрация" : "Вход в аккаунт"}
        </h2>
        <p className="auth-subtitle">
          {isRegister
            ? "Заполните данные для создания профиля"
            : "Введите номер телефона и пароль"}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="auth-field">
              <label>Имя</label>
              <input
                type="text"
                name="name"
                placeholder="Азамат"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label>Номер телефона</label>
            <input
              type="tel"
              name="call_number"
              placeholder="+7 (999) 000-00-00"
              value={formData.call_number}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label>Пароль</label>
            <input
              type="password"
              name="password"
              placeholder="Введите пароль"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading
              ? "Загрузка..."
              : isRegister
              ? "Зарегистрироваться"
              : "Авторизация"}
          </button>
        </form>

        <div className="auth-switch">
          <span>{isRegister ? "Уже есть аккаунт?" : "Нет аккаунта?"}</span>
          <button type="button" className="auth-link" onClick={toggleMode}>
            {isRegister ? "Войти" : "Зарегистрироваться"}
          </button>
        </div>
      </div>
    </div>
  );
}
