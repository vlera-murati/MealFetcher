// NavBar.jsx
import React, { useState } from "react";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  const body = document.querySelector("body");

  const changeBgToWhite = () => {
    body.style.backgroundColor = "white";
    body.style.color = "black";
    setTheme("light");
  };

  const changeBgToBlack = () => {
    body.style.backgroundColor = "black";
    body.style.color = "white";
    setTheme("dark");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="https://cyberacademy.co">
          <img
            src="./src/images/CyberAcademy.png"
            alt="Cyber Academy"
            className="h-12"
          />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded hover:bg-gray-100 transition"
        >
          Menu
        </button>

        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } md:flex md:items-center md:space-x-6`}
        >
          <a
            href="/"
            className="my-2 md:my-0 text-gray-700 hover:text-gray-950 transition"
          >
            Home
          </a>
          <a
            href="/about"
            className="my-2 md:my-0 text-gray-700 hover:text-gray-950 transition"
          >
            About
          </a>

          <div className="relative my-2 md:my-0">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white bg-white  transition"
            >
              Training <i className="fa-solid fa-arrow-down"></i>
            </button>
            {isOpen && (
              <div className="absolute mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded">
                <a
                  href="/trainings/1"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition"
                >
                  Trajnimi 1
                </a>
                <a
                  href="/trainings/2"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition"
                >
                  Trajnimi 2
                </a>
                <a
                  href="/trainings/3"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition"
                >
                  Trajnimi 3
                </a>
              </div>
            )}
          </div>

          <a
            href="/login"
            className="my-2 md:my-0 text-gray-700 hover:text-gray-950 transition"
          >
            Login
          </a>
          <a
            href="/register"
            className="my-2 md:my-0 text-gray-700 hover:text-gray-950 transition"
          >
            Register
          </a>
          <button onClick={() => changeBgToBlack()} className="my-2 md:my-0 text-blue-500">
            <i className="fa-solid fa-moon"></i>
          </button>
          <button onClick={() => changeBgToWhite()} className="my-2 md:my-0 text-yellow-400">
            <i className="fa-solid fa-sun"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
