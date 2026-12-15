import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Content from "./components/Content/Content";
import CategoryPage from "./components/CategoryPage/CategoryPage";
import AuthPage from "./Auth/AuthPage.js";
import BookingPage from "./Booking/BookingPage.js";
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/nature" element={<CategoryPage category="Природа" />} />
        <Route path="/cities" element={<CategoryPage category="Города" />} />
          <Route path="/all" element={<CategoryPage category="Все маршруты" />} />
    <Route path="/booking" element={<BookingPage />} />
        <Route path="/login" element={<AuthPage initialMode="login" />} />
        <Route path="/register" element={<AuthPage initialMode="register" />} />
      </Routes>
    </Router>
  );
}
