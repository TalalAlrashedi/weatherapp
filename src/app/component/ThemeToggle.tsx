"use client";

import { useEffect, useState } from "react";
import { WiMoonWaningCrescent3, WiDaySunny } from "weather-icons-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle("dark", storedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="flex items-center justify-center">
      <label className="relative inline-flex items-center cursor-pointer ">
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={toggleTheme}
          className="sr-only peer"
        />

        <div
          className="w-14 h-7 bg-slate-300 rounded-full peer peer-focus:ring-indigo-500 dark:bg-gray-700 peer-checked:bg-indigo-200 transition-colors duration-300
        "
        ></div>

        <div className="absolute top-0.5 left-[2px] bg-white border-gray-300 border rounded-full h-6 w-6 transition-transform duration-300 transform peer-checked:translate-x-7"></div>
        {theme === "light" ? (
          <WiDaySunny size={22} className="absolute left-1 text-amber-500" />
        ) : (
          <WiMoonWaningCrescent3
            size={22}
            className="absolute right-1 text-indigo-600"
          />
        )}
      </label>
    </div>
  );
}
