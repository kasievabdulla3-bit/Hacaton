import { BrowserRouter , Route , Routes } from 'react-router-dom';

import './App.css';
import Header from './components/Header/Header';
import Content from './components/Content/Content';
import About from './components/About/About';
function App() {
  return (
    <BrowserRouter>
    <Header />
        <Routes>
          <Route path="/site" element={<Content />} />
          <Route path="/about" element={<About />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;