import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 w-full bg-black/40 backdrop-blur-md z-50 ">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-3">
        {/* Logo */}
        <h2 className="text-2xl font-bold text-blue-500">
          T<span className="text-white">he</span>B
          <span className="text-white">immer</span>V
          <span className="text-white">erse</span>
        </h2>

        {/* Desktop Links */}
        <nav className="hidden md:flex gap-6 text-white font-medium">
          <a href="#models" className="hover:text-blue-400">Models</a>
          <a href="#specs" className="hover:text-blue-400">Specs</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex gap-3">
          <a href="#login" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
            Login
          </a>
          <a href="#register" className="bg-gray-200 text-black px-4 py-2 rounded-lg hover:bg-gray-300 transition">
            Register
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Links */}
      {open && (
        <div className="md:hidden bg-black/80 flex flex-col gap-4 p-4 text-white">
          <a href="#models" onClick={() => setOpen(false)}>Models</a>
          <a href="#specs" onClick={() => setOpen(false)}>Specs</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <a href="#login" className="bg-blue-500 text-white px-4 py-2 rounded-lg">Login</a>
          <a href="#register" className="bg-gray-200 text-black px-4 py-2 rounded-lg">Register</a>
        </div>
      )}
    </header>
  );
}
