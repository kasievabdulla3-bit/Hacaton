import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Content from "./components/Content/Content";
import CategoryPage from "./components/CategoryPage/CategoryPage";

import natureImg from "./components/Content/images/vodopad.jpg";
import cityImg from "./components/Content/images/city.jpg";

export default function App() {
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Content />} />
        <Route
          path="/nature"
          element={<CategoryPage category="Природа" bgImage={natureImg} />}
        />
        <Route
          path="/cities"
          element={<CategoryPage category="Города" bgImage={cityImg} />}
        />
      </Routes>
    </Router>
  );
}
