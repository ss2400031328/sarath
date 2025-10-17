import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0f0f0f] text-gray-100 font-sans">
        <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-yellow-400">Sarath Surya — Alice & Bob</h1>
          <div className="space-x-6">
            <Link to="/" className="hover:text-yellow-400">Home</Link>
            <Link to="/projects" className="hover:text-yellow-400">Portfolio</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
    </Router>
  );
}
