import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Content/content.css";
import "./categorypage.css";
import Card from "../Card/Card";

import natureImg from "../Content/images/vodopad.jpg";
import cityImg from "../Content/images/city.jpg";

export default function CategoryPage({ category }) {
  const navigate = useNavigate();

  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const currentBg = category === "Природа" ? natureImg : cityImg;

  useEffect(() => {
    const controller = new AbortController();

    const fetchTours = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `http://localhost:5000/api/tours?category=${encodeURIComponent(category)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Ошибка загрузки данных");
        }

        const data = await response.json();
        setTours(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            "Не удалось загрузить туры. Проверьте подключение к серверу.",
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTours();

    return () => controller.abort();
  }, [category]);

  return (
    <div
      className="category-page"
      style={{ backgroundImage: `url(${currentBg})` }}
    >
      <header className="category-header">
        <div className="category-header-left">
          <button className="child-btn" onClick={() => navigate("/")}>
            ← На главную
          </button>
          <div className="category-heading">
            <h1 className="category-title">{category}</h1>
            <p className="category-subtitle">
              {category === "Природа"
                ? "Горы, водопады и ущелья Кавказа"
                : "История, архитектура и гостеприимство кавказских городов"}
            </p>
          </div>
        </div>

        <div className="category-badge">
          {loading ? "CaucasusTrails" : `Маршрутов: ${tours.length}`}
        </div>
      </header>

      <main className="category-container">
        {loading && <p className="category-status">Загружаем маршруты...</p>}
        {error && <p className="category-status">{error}</p>}

        {!loading && !error && tours.length === 0 && (
          <p className="category-status">
            В разделе «{category}» пока нет туров.
          </p>
        )}

        {!loading && !error && tours.length > 0 && (
          <div className="cards-grid">
            {tours.map((tour) => (
              <Card
                key={tour.id}
                image={tour.image_url}
                region={tour.region}
                title={tour.title}
                description={tour.description}
                duration={tour.duration}
                dates={tour.available_dates}
                seatsLeft={tour.seats_left}
                price={`${Number(tour.price).toLocaleString("ru-RU")} ₽`}
                onBook={({ selectedDate }) =>
                  console.log("Бронирование тура:", { ...tour, selectedDate })
                }
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
