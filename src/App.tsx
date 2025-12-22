import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Homepage from './pages/home.tsx';
import About from './pages/about.tsx';
import Contact from './pages/contact.tsx';
import Footer from './components/footer';
import { Analytics } from "@vercel/analytics/next"

function App() {
  return (
    <Router>
      <Analytics />
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path='*' element={<Homepage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App
