"use strict";

const THEME_STORAGE_KEY = "portfolio-theme";
const themeToggle = document.querySelector("#theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function readSavedTheme() {
  try {
    let savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme !== "light" && savedTheme !== "dark") {
      savedTheme = localStorage.getItem("skill-shop-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        localStorage.setItem(THEME_STORAGE_KEY, savedTheme);
      }
    }
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
  } catch (error) {
    console.error("Impossible de lire la préférence de thème :", error);
    return null;
  }
}

function applyTheme(isDark) {
  document.documentElement.classList.toggle("dark", isDark);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
  }
  if (themeColorMeta) {
    themeColorMeta.content = isDark ? "#101b2a" : "#14213d";
  }
}

const savedTheme = readSavedTheme();
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme === null ? prefersDark : savedTheme === "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = !document.documentElement.classList.contains("dark");
    applyTheme(isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch (error) {
      console.error("Impossible d'enregistrer la préférence de thème :", error);
    }
  });
}
