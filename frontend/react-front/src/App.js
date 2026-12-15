import { Route, Routes, Link } from "react-router-dom";
import React from "react";

function App() {
  return (
    <div className="App">
      <header>
        <div className="logo-h">Caucaus</div>
        <div className="nav">
          <Link to="/">Home</Link>
          <Link to="/popular">Popular</Link>
        </div>
        <main>
          <Routes>
            <Route path="/" element={<Content />} />
            <Route path="/about" element={<About />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/reg" element={<Reg />} />
          </Routes>
        </main>
      </header>
    </div>
  );
}

export default App;
