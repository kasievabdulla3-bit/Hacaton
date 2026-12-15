import React, { useState } from "react";
import "./card.css";
const FALLBACK_IMG =
  "https://unsplash.com";

export default function Card({
  image,
  region = "Кавказ",
  title = "Название маршрута",
  description = "Описание программы маршрута уточняется.",
  duration = "1 день",
  dates = [],
  seatsLeft = 0,
  price = "0 ₽",
  onBook,
}) {
  const availableDates = Array.isArray(dates)
    ? dates
    : typeof dates === "string"
    ? dates.split(",").map((d) => d.trim())
    : [];

  const [selectedDate, setSelectedDate] = useState(availableDates[0] || "");
  const [imgSrc, setImgSrc] = useState(image || FALLBACK_IMG);

  const isSoldOut = Number(seatsLeft) <= 0;
  const isLowSeats = !isSoldOut && Number(seatsLeft) <= 3;

  const handleBook = () => {
    if (!isSoldOut && onBook) {
      onBook({ selectedDate });
    }
  };

  return (
    <article className="tour-card">
      <div className="card-media">
        <img
          src={imgSrc}
          alt={title}
          className="card-img"
          onError={() => {
            if (imgSrc !== FALLBACK_IMG) {
              setImgSrc(FALLBACK_IMG);
            }
          }}
        />
        <span className="card-region">{region}</span>
        <span
          className={`card-seats ${
            isSoldOut ? "soldout" : isLowSeats ? "low" : ""
          }`}
        >
          {isSoldOut ? "Мест нет" : `Осталось мест: ${seatsLeft}`}
        </span>
      </div>

      <div className="card-body">
        <div className="card-duration">⏱ {duration}</div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>

        {availableDates.length > 0 && (
          <div className="card-dates">
            <span className="dates-label">Выберите дату:</span>
            <div className="dates-list">
              {availableDates.map((date, i) => (
                <button
                  key={i}
                  type="button"
                  className={`date-btn ${selectedDate === date ? "active" : ""}`}
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="card-footer">
          <div className="price-block">
            <span className="price-label">За 1 человека</span>
            <span className="price-value">{price}</span>
          </div>

          <button
            type="button"
            className="book-btn"
            onClick={handleBook}
            disabled={isSoldOut}
          >
            {isSoldOut ? "Мест нет" : "Забронировать"}
          </button>
        </div>
      </div>
    </article>
  );
}
