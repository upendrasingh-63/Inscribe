import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Navbar() {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  return (
    <div className="flex justify-between p-4 bg-blue-500 text-white dark:bg-gray-900 ">
      <div className="text-3xl">Meri Awaaz</div>
      <button className="text-lg border-2 p-2 " onClick={toggleTheme}>
        {isDark ? "🌙 Dark" : "☀️ Light"}
      </button>
    </div>
  );
}

export default Navbar;
