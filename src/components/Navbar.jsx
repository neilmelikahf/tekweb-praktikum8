import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = (path) =>
    `px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-lg ${
      location.pathname === path
        ? "text-blue-600 bg-blue-50"
        : "text-gray-600 hover:text-blue-500 hover:bg-gray-50"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-100">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Neil
            </span>
            <span className="text-xs text-gray-500 -mt-1">Portfolio</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-2">
          <Link to="/" className={linkClass("/")}>
            Beranda
          </Link>
          <Link to="/projects" className={linkClass("/projects")}>
            Portofolio
          </Link>
          <Link to="/contact" className={linkClass("/contact")}>
            Kontak
          </Link>
        </div>

        {/* CTA Button */}
        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <span>Hubungi Saya</span>
          <span>→</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="w-5 h-5 flex flex-col justify-center gap-1">
            <span className={`h-0.5 w-full bg-gray-600 rounded transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`h-0.5 w-full bg-gray-600 rounded transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`h-0.5 w-full bg-gray-600 rounded transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 py-4 bg-white border-t border-gray-100 space-y-2">
          <Link 
            to="/" 
            className={`block ${linkClass("/")}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Beranda
          </Link>
          <Link 
            to="/projects" 
            className={`block ${linkClass("/projects")}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Portofolio
          </Link>
          <Link 
            to="/contact" 
            className={`block ${linkClass("/contact")}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Kontak
          </Link>
          <Link
            to="/contact"
            className="block w-full text-center px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:shadow-xl transition-all duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Hubungi Saya →
          </Link>
        </div>
      </div>
    </header>
  );
}