import { Route, Routes, Link } from "react-router-dom";
import React from "react";
import About from "./components/About/About.js";
import Content from "./components/Content/Content.js";

function App() {
  return (
    <div className="App">
      <header>
        <div className="logo-h">Caucaus</div>
        <div className="nav">
          <Link to="/content">Home</Link>
          <Link to="/popular">Popular</Link>
        </div>
       
      </header>
       <main>
          <Routes>
            <Route path="/content" element={<Content />} />
            <Route path="/about" element={<About />} />

          </Routes>
        </main>
        <Content />
    </div>
  );
}

export default App;
