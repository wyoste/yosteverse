"use client";

import React, { useMemo, useState } from "react";

import styles from "@/app/yoste/yoste.module.css";

interface JournalEntry {
  date: string; // YYYY-MM-DD
  quote: string;
  meals: {
    breakfast: string;
    lunch: string;
    dinner: string;
  };
  entry: string;
  columns: number;
}

const initialEntries: JournalEntry[] = [
  {
    date: todayISO(),
    quote: "No zero days — even a sentence counts.",
    meals: {
      breakfast: "Overnight oats with berries",
      lunch: "Leftover ramen and iced green tea",
      dinner: "Roasted vegetables with couscous",
    },
    entry:
      "Mapped a few ideas for VirtuWill and rearranged the hooks for the music sampler. The multi-column editor feels right for scanning notes.",
    columns: 1,
  },
  bumpDays(-1, {
    quote: "Let curiosity be louder than fear.",
    meals: {
      breakfast: "Espresso, orange slices",
      lunch: "Tomato soup and grilled cheese",
      dinner: "Sushi with friends",
    },
    entry: "Walked the river trail, recorded ambience for future tracks, and clipped herb cuttings for the indoor garden.",
    columns: 1,
  }),
  bumpDays(-2, {
    quote: "Write it like you talk to your future self.",
    meals: {
      breakfast: "Smoothie with spinach and mango",
      lunch: "Leftover curry",
      dinner: "Baked salmon, rice, and broccoli",
    },
    entry: "Sketched a travelogue layout. Added AI hints to photos so the captioner can riff better when I ship the backend.",
    columns: 1,
  }),
];

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function bumpDays(offset: number, data: Omit<JournalEntry, "date">): JournalEntry {
  const base = new Date();
  base.setDate(base.getDate() + offset);
  const [isoDate] = base.toISOString().split("T");
  return { date: isoDate, ...data };
}

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface EditableBlockProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  multiColumn?: number;
}

function EditableBlock({
  label,
  value,
  placeholder,
  onChange,
  multiColumn,
}: EditableBlockProps) {
  return (
    <div className={styles.block}>
      <div className={styles.sectionTitle}>{label}</div>
      <div
        role="textbox"
        className={`${styles.editable} ${!value ? styles.editableEmpty : ""}`}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        style={multiColumn ? { columnCount: multiColumn } : undefined}
        onInput={(event) => onChange((event.target as HTMLDivElement).innerText)}
      >
        {value}
      </div>
    </div>
  );
}

export function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>(initialEntries);
  const [openDate, setOpenDate] = useState<string>(initialEntries[0].date);
  const [newDate, setNewDate] = useState<string>(todayISO());

  const sortedEntries = useMemo(
    () => [...entries].sort((a, b) => b.date.localeCompare(a.date)),
    [entries],
  );

  function ensureEntry(date: string) {
    const existing = entries.find((entry) => entry.date === date);
    if (existing) {
      setOpenDate(date);
      return;
    }
    const next: JournalEntry = {
      date,
      quote: "",
      meals: { breakfast: "", lunch: "", dinner: "" },
      entry: "",
      columns: 1,
    };
    setEntries((prev) => [...prev, next]);
    setOpenDate(date);
  }

  function updateEntry(date: string, updater: (entry: JournalEntry) => JournalEntry) {
    setEntries((prev) => prev.map((entry) => (entry.date === date ? updater(entry) : entry)));
  }

  return (
    <section aria-label="Journal">
      <header className={styles.journalHeader}>
        <div>
          <h2>Journal</h2>
          <p className={styles.muted}>Keep one entry per day. Open one card to collapse the rest.</p>
        </div>
        <div className={styles.journalActions}>
          <input
            type="date"
            className={styles.dateInput}
            value={newDate}
            onChange={(event) => setNewDate(event.target.value)}
            aria-label="Entry date"
          />
          <button className={styles.addButton} type="button" onClick={() => ensureEntry(newDate)}>
            Add entry
          </button>
        </div>
      </header>

      <div className={styles.timeline} aria-label="Journal timeline">
        {sortedEntries.map((entry) => {
          const isOpen = openDate === entry.date;
          return (
            <article key={entry.date} className={styles.card} data-date={entry.date}>
              <header
                className={styles.cardHeader}
                role="button"
                aria-expanded={isOpen}
                onClick={() => setOpenDate(isOpen ? "" : entry.date)}
              >
                <div className={styles.date}>{formatDate(entry.date)}</div>
                <div className={styles.meta}>
                  <span className={styles.pill}>Quote</span>
                  <span className={styles.pill}>Meals</span>
                  <span className={styles.pill}>Entry</span>
                </div>
              </header>

              {isOpen ? (
                <div className={styles.cardBody}>
                  <EditableBlock
                    label="Quote"
                    value={entry.quote}
                    placeholder="Write a quote or a line that matters today…"
                    onChange={(value) => updateEntry(entry.date, (e) => ({ ...e, quote: value }))}
                  />

                  <div className={styles.block}>
                    <div className={styles.sectionTitle}>Meals</div>
                    <div className={styles.mealsGrid}>
                      {(["breakfast", "lunch", "dinner"] as const).map((meal) => (
                        <div key={meal} className={styles.meal}>
                          <div className={`${styles.pill} ${styles.label}`}>{meal.charAt(0).toUpperCase()}</div>
                          <div
                            role="textbox"
                            className={`${styles.editable} ${styles.editableSmall} ${
                              !entry.meals[meal] ? styles.editableEmpty : ""
                            }`}
                            contentEditable
                            suppressContentEditableWarning
                            data-placeholder={`${meal.charAt(0).toUpperCase()}${meal.slice(1)}…`}
                            onInput={(event) =>
                              updateEntry(entry.date, (e) => ({
                                ...e,
                                meals: {
                                  ...e.meals,
                                  [meal]: (event.target as HTMLDivElement).innerText,
                                },
                              }))
                            }
                          >
                            {entry.meals[meal]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={styles.entry}>
                    <div className={styles.ribbon}>
                      <span className={styles.hint}>Columns</span>
                      <div className={styles.btnGroup} aria-label="Columns">
                        {[1, 2, 3].map((count) => (
                          <button
                            key={count}
                            type="button"
                            className={`${styles.tool} ${entry.columns === count ? styles.toolActive : ""}`}
                            onClick={() =>
                              updateEntry(entry.date, (e) => ({
                                ...e,
                                columns: count,
                              }))
                            }
                          >
                            {count}
                          </button>
                        ))}
                      </div>
                    </div>

                    <EditableBlock
                      label="Entry"
                      value={entry.entry}
                      placeholder="Free-write here…"
                      onChange={(value) => updateEntry(entry.date, (e) => ({ ...e, entry: value }))}
                      multiColumn={entry.columns}
                    />
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
