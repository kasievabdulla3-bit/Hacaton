import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./bookingPage.css";
import bgImg from "./images/mountain.jpg";

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

export default function BookingPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAuth = Boolean(user.id || user.token || user.call_number);

  const [tours, setTours] = useState([]);
  const [tourId, setTourId] = useState(state?.tourId || "");
  const [dateId, setDateId] = useState(state?.eventDateId || "");
  const [people, setPeople] = useState(1);
  const [name, setName] = useState(user.name || "");
  const [phone, setPhone] = useState(user.call_number || "");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/events")
      .then((res) => {
        if (!res.ok) throw new Error("Не удалось загрузить маршруты");
        return res.json();
      })
      .then((rows) => {
        const map = new Map();
        rows.forEach((r) => {
          const item = {
            id: r.event_date_id,
            label: formatDate(r.event_date),
            seats: Math.max(0, r.max_booking - r.booked),
          };
          if (!map.has(r.id)) {
            map.set(r.id, {
              id: r.id,
              title: r.title,
              region: r.region,
              price: r.price,
              dates: [item],
            });
          } else {
            map.get(r.id).dates.push(item);
          }
        });

        const list = Array.from(map.values());
        setTours(list);

        if (!state?.tourId && list.length) {
          setTourId(String(list[0].id));
          setDateId(String(list[0].dates[0]?.id || ""));
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [state]);

  const tour = tours.find((t) => String(t.id) === String(tourId));
  const dates = tour?.dates || [];
  const dateObj = dates.find((d) => String(d.id) === String(dateId));
  const maxSeats = dateObj?.seats ?? 0;
  const totalPrice = (tour?.price || 0) * people;

  const handleTourChange = (e) => {
    const nextId = e.target.value;
    setTourId(nextId);
    const found = tours.find((t) => String(t.id) === String(nextId));
    setDateId(String(found?.dates[0]?.id || ""));
    setPeople(1);
  };

  const handleDateChange = (e) => {
    const nextId = e.target.value;
    setDateId(nextId);
    const found = dates.find((d) => String(d.id) === String(nextId));
    if (found && people > found.seats) setPeople(Math.max(1, found.seats));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuth) return navigate("/login");
    if (!dateId || maxSeats <= 0) return setError("Выберите дату со свободными местами");

    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("http://localhost:8000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_date_id: Number(dateId),
          user_id: Number(user.id),
          people: Number(people),
          name,
          call_number: phone,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "Ошибка при бронировании");

      setBooking(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="booking-page" style={{ backgroundImage: `url(${bgImg})` }}>
      <button className="booking-back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="booking-card">
        {!isAuth ? (
          <div className="booking-success">
            <h2 className="booking-title">Требуется авторизация</h2>
            <p className="booking-subtitle">
              Войдите в аккаунт или зарегистрируйтесь для бронирования.
            </p>
            <button className="booking-submit" onClick={() => navigate("/login")}>
              Войти в аккаунт
            </button>
            <button
              className="booking-back-btn"
              style={{ position: "static", width: "100%", marginTop: 4 }}
              onClick={() => navigate("/register")}
            >
              Зарегистрироваться
            </button>
          </div>
        ) : booking ? (
          <div className="booking-success">
            <div className="success-icon">✓</div>
            <h2 className="booking-title">Заявка №{booking.id}</h2>
            <p className="booking-subtitle">
              Маршрут <strong>«{tour?.title}»</strong> на <strong>{dateObj?.label}</strong>{" "}
              оформлен для <strong>{name}</strong> ({people} чел.).
            </p>
            <div className="booking-total-box">
              <div className="total-info">
                <span className="total-label">
                  Статус: {booking.status === "created" ? "Создано" : booking.status}
                </span>
                <span className="total-calc">Номер брони: #{booking.id}</span>
              </div>
              <strong className="total-price">{totalPrice.toLocaleString("ru-RU")} ₽</strong>
            </div>
            <button className="booking-submit" onClick={() => navigate("/")}>
              На главную
            </button>
          </div>
        ) : (
          <>
            <h2 className="booking-title">Бронирование</h2>
            <p className="booking-subtitle">Выберите маршрут, дату и укажите контакты</p>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="booking-field">
                <label>Туристическая услуга</label>
                <select value={tourId} onChange={handleTourChange} disabled={loading} required>
                  {loading && <option>Загрузка...</option>}
                  {tours.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title} ({t.region}) — {t.price.toLocaleString("ru-RU")} ₽
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-row">
                <div className="booking-field">
                  <label>Доступная дата</label>
                  <select value={dateId} onChange={handleDateChange} disabled={!dates.length} required>
                    {dates.map((d) => (
                      <option key={d.id} value={d.id} disabled={d.seats === 0}>
                        {d.label} (мест: {d.seats})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="booking-field booking-field--small">
                  <label>Участников</label>
                  <div className="counter-box">
                    <button
                      type="button"
                      className="counter-btn"
                      onClick={() => setPeople((p) => Math.max(1, p - 1))}
                      disabled={people <= 1}
                    >
                      −
                    </button>
                    <span className="counter-val">{people}</span>
                    <button
                      type="button"
                      className="counter-btn"
                      onClick={() => setPeople((p) => Math.min(maxSeats || 1, p + 1))}
                      disabled={people >= maxSeats}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="booking-field">
                <label>Ваше имя</label>
                <input
                  type="text"
                  placeholder="Азамат"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="booking-field">
                <label>Контактный телефон</label>
                <input
                  type="tel"
                  placeholder="+7 (999) 000-00-00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="booking-total-box">
                <div className="total-info">
                  <span className="total-label">Итоговая стоимость</span>
                  <span className="total-calc">
                    {tour ? `${tour.price.toLocaleString("ru-RU")} ₽ × ${people} чел.` : "—"}
                  </span>
                </div>
                <span className="total-price">{totalPrice.toLocaleString("ru-RU")} ₽</span>
              </div>

              {error && <p className="booking-error">{error}</p>}

              <button
                type="submit"
                className="booking-submit"
                disabled={submitting || maxSeats <= 0}
              >
                {submitting ? "Оформляем..." : maxSeats <= 0 ? "Мест нет" : "Подтвердить бронирование"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
