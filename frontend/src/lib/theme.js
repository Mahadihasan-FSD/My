import { useEffect, useState } from "react";

const read = () => {
  try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
};

export const useTheme = () => {
  const [theme, setTheme] = useState(read);
  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
};
