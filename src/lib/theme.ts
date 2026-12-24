export const THEME_STORAGE_KEY = "theme";

/** Runs in <head> before first paint so a saved dark theme never flashes white. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch{}`;
