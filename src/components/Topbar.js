import { Sun, Moon } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Topbar() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <div className="h-14 bg-white dark:bg-gray-800 flex justify-end items-center px-6 shadow">
      <button onClick={() => setDark(!dark)}>
        {dark ? <Sun /> : <Moon />}
      </button>
    </div>
  );
}




