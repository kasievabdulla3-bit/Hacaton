import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Content/content.css";
import "../CategoryPage/categorypage.css";
import Card from "../Card/Card";

import natureImg from "../Content/images/vodopad.jpg";
import cityImg from "../Content/images/city.jpg";
import mountainImg from "../Content/images/mountain.jpg";

const formatEventDate = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
};

const formatDuration = (timeStr) => {
  if (!timeStr) return "1 день";
  const [hours, minutes] = timeStr.split(":").map(Number);
  if (hours && minutes) return `${hours} ч ${minutes} мин`;
  if (hours) return `${hours} ч`;
  return `${minutes} мин`;
};

export default function CategoryPage({ category = "Все маршруты" }) {
  const navigate = useNavigate();

  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isAll = category === "Все маршруты";
  const isNature = category === "Природа";

  const currentBg = isAll ? mountainImg : isNature ? natureImg : cityImg;
  const currentSubtitle = isAll
    ? "Все доступные туры и экскурсии по Кавказу"
    : isNature
    ? "Горы, водопады и ущелья Кавказа"
    : "История, архитектура и гостеприимство кавказских городов";

  useEffect(() => {
    const controller = new AbortController();

    const fetchTours = async () => {
      setLoading(true);
      setError(null);

      try {
        const url = isAll
          ? "http://localhost:8000/api/events"
          : `http://localhost:8000/api/events?category=${encodeURIComponent(category)}`;

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const rows = await response.json();

        const groupedMap = new Map();

        rows.forEach((row) => {
          const formattedDate = formatEventDate(row.event_date);
          const freeSeats = Math.max(0, row.max_booking - row.booked);

          if (!groupedMap.has(row.id)) {
            groupedMap.set(row.id, {
              id: row.id,
              title: row.title,
              description: row.description,
              region: row.region,
              category: row.category,
              duration: formatDuration(row.duration),
              price: row.price,
              image_url: row.image_url || null,
              datesList: [
                {
                  event_date_id: row.event_date_id,
                  label: formattedDate,
                  seatsLeft: freeSeats,
                },
              ],
            });
          } else {
            groupedMap.get(row.id).datesList.push({
              event_date_id: row.event_date_id,
              label: formattedDate,
              seatsLeft: freeSeats,
            });
          }
        });

        setTours(Array.from(groupedMap.values()));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Не удалось загрузить туры. Проверьте подключение к серверу.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTours();

    return () => controller.abort();
  }, [category, isAll]);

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
            <p className="category-subtitle">{currentSubtitle}</p>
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
            {tours.map((tour) => {
              const defaultSeats = tour.datesList[0]?.seatsLeft ?? 0;

              return (
                <Card
                  key={tour.id}
                  image={tour.image_url}
                  region={tour.region}
                  title={tour.title}
                  description={tour.description}
                  duration={tour.duration}
                  dates={tour.datesList.map((d) => d.label)}
                  seatsLeft={defaultSeats}
                  price={`${Number(tour.price).toLocaleString("ru-RU")} ₽`}
                  onBook={({ selectedDate }) => {
                    const chosen = tour.datesList.find(
                      (d) => d.label === selectedDate
                    );
                    console.log("Данные для бронирования:", {
                      event_date_id: chosen?.event_date_id,
                      tour_title: tour.title,
                      selectedDate,
                    });
                  }}
                />
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}