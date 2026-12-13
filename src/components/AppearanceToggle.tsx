"use client";

import { useLayoutEffect, useState } from "react";
import { APPEARANCE_KEY } from "@/lib/appearance";
import styles from "./AppearanceToggle.module.css";

const choices = {
  light: { label: "Light", mark: "D1" },
  dark: { label: "Dark", mark: "A4" },
  automatic: { label: "Automatic", mark: "G4" },
} as const;

type Appearance = keyof typeof choices;

function apply(choice: Appearance) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.appearance =
    choice === "automatic" ? (systemDark ? "dark" : "light") : choice;
}

export function AppearanceToggle() {
  const [choice, setChoice] = useState<Appearance>("automatic");

  useLayoutEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(APPEARANCE_KEY);
    } catch {}
    const initial = saved === "dark" || saved === "light" ? saved : "automatic";
    setChoice(initial);
    apply(initial);
  }, []);

  function choose(next: Appearance) {
    setChoice(next);
    apply(next);
    // The first-paint script follows system changes when no override is stored.
    try {
      if (next === "automatic") localStorage.removeItem(APPEARANCE_KEY);
      else localStorage.setItem(APPEARANCE_KEY, next);
    } catch {}
  }

  const { label, mark } = choices[choice];
  return (
    <span className={`${styles.icon} ${styles.appearance}`}>
      <span aria-hidden="true" className={styles.appearanceMark}
        style={{ maskImage: `url(/marks/${mark}.png)` }} />
      <select
        aria-label="Appearance"
        title={`Appearance · ${label}`}
        value={choice}
        onChange={(event) => choose(event.target.value as Appearance)}
      >
        {Object.entries(choices).map(([value, option]) => (
          <option key={value} value={value}>{option.label}</option>
        ))}
      </select>
    </span>
  );
}
