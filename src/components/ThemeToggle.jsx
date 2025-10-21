import { Sun, Moon } from "lucide-react";

const ThemeToggle = ({ dark, setDark }) => {
  return (
    <button
      onClick={() => setDark(!dark)}
      className={`relative w-10 h-10 flex items-center justify-center rounded-full shadow-md overflow-hidden transition-all duration-500 ${
        dark
          ? "bg-gradient-to-br from-indigo-700 to-blue-600 text-yellow-300"
          : "bg-gradient-to-br from-yellow-200 to-orange-400 text-gray-800"
      }`}
      title="Toggle Theme"
    >
      {/* ☀️ Sun */}
      <div
        className={`absolute transition-all duration-700 transform ${
          dark
            ? "opacity-0 rotate-180 scale-0"
            : "opacity-100 rotate-0 scale-100"
        }`}
      >
        <Sun size={20} />
      </div>

      {/* 🌙 Moon */}
      <div
        className={`absolute transition-all duration-700 transform ${
          dark
            ? "opacity-100 rotate-0 scale-100"
            : "opacity-0 rotate-180 scale-0"
        }`}
      >
        <Moon size={20} />
      </div>
    </button>
  );
};

export default ThemeToggle;
