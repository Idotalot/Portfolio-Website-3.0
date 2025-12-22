import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Homepage from './pages/home.tsx';
import About from './pages/about.tsx';
import Contact from './pages/contact.tsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path='*' element={<Homepage />} />
      </Routes>
    </Router>
  );
}

export default App
