const STORAGE_KEY = "theme";

/** Runs in <head> before first paint so a dark visitor never sees a white flash. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")`;

export const toggleTheme = () => {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Storage is blocked: the choice still holds until the page is closed.
  }
};
