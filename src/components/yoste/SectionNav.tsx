"use client";

import React from "react";

import styles from "@/app/yoste/yoste.module.css";

export type SectionId = "home" | "music" | "travel" | "resume" | "garden" | "journal";

interface SectionNavProps {
  active: SectionId;
  onSelect: (id: SectionId) => void;
}

const sections: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "music", label: "Music" },
  { id: "travel", label: "Travel" },
  { id: "resume", label: "Resume" },
  { id: "garden", label: "Garden" },
  { id: "journal", label: "Journal" },
];

export function SectionNav({ active, onSelect }: SectionNavProps) {
  return (
    <nav className={styles.nav} aria-label="Yoste sections">
      {sections.map((section) => (
        <button
          key={section.id}
          className={`${styles.navButton} ${active === section.id ? styles.navButtonActive : ""}`}
          type="button"
          onClick={() => onSelect(section.id)}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}
