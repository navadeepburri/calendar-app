"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PHOTO_IDS = [
  "1483664852095-d6cc6870702d",
  "1519681393784-d120267933ba",
  "1490750967868-88aa4486c946",
  "1522383225653-ed111181a951",
  "1500530855697-b586d89ba3ee",
  "1507525428034-b723cf961d3e",
  "1501785888041-af3ef285b470",
  "1470770841072-f978cf4d019e",
  "1506744038136-46273834b3fb",
  "1500534314209-a25ddb2bd429",
  "1441974231531-c6227db76b6e",
  "1483921020237-2ff51e8e4b22",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const STORAGE_KEY = "wall_calendar_daily_notes";
const INITIAL_DATE = new Date(2026, 3, 1);

function Chevron({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-12 w-12 ${direction === "right" ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function toDateKey(year, month, day) {
  return `${year}-${month + 1}-${day}`;
}

function getImgUrl(idx) {
  return `https://images.unsplash.com/photo-${PHOTO_IDS[idx]}?auto=format&fit=crop&w=1200&q=60`;
}

export default function WallCalendar() {
  const [currentDate, setCurrentDate] = useState(INITIAL_DATE);
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [notes, setNotes] = useState(() => {
    if (typeof window === "undefined") {
      return {};
    }

    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  const monthIdx = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const today = new Date();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const firstDayOfMonth = (new Date(year, monthIdx, 1).getDay() + 6) % 7;
  const heroSrc = getImgUrl(monthIdx);
  const nextSrc = getImgUrl((monthIdx + 1) % 12);
  const prevSrc = getImgUrl((monthIdx + 11) % 12);
  const startNumber = rangeStart ? Number(rangeStart.split("-")[2]) : null;
  const endNumber = rangeEnd ? Number(rangeEnd.split("-")[2]) : null;
  const lowDay =
    startNumber !== null && endNumber !== null ? Math.min(startNumber, endNumber) : null;
  const highDay =
    startNumber !== null && endNumber !== null ? Math.max(startNumber, endNumber) : null;
  const activeNoteKey =
    rangeStart && rangeEnd
      ? `${rangeStart}_${rangeEnd}`
      : rangeStart
        ? rangeStart
        : `${year}-${monthIdx + 1}`;
  const selectedLabel =
    rangeStart && rangeEnd
      ? `${MONTHS[monthIdx]} ${lowDay} -> ${highDay}`
      : rangeStart
        ? `${MONTHS[monthIdx]} ${startNumber}`
        : "Select a start date";

  useEffect(() => {
    [nextSrc, prevSrc].forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [nextSrc, prevSrc]);

  function changeMonth(offset) {
    setIsReady(false);
    setCurrentDate(new Date(year, monthIdx + offset, 1));
    setRangeStart(null);
    setRangeEnd(null);
  }

  function handleNoteChange(value) {
    const updated = { ...notes, [activeNoteKey]: value };
    setNotes(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  }

  function handleDaySelect(day) {
    const dateKey = toDateKey(year, monthIdx, day);

    if (!rangeStart || rangeEnd) {
      setRangeStart(dateKey);
      setRangeEnd(null);
      return;
    }

    if (new Date(dateKey) < new Date(rangeStart)) {
      setRangeStart(dateKey);
      setRangeEnd(null);
      return;
    }

    setRangeEnd(dateKey);
  }

  return (
    <div className="flex min-h-screen items-start justify-center bg-[#F8F7F4] p-4 pt-16 font-serif md:p-12 md:pt-24">
      <div className="hidden" aria-hidden="true">
        {PHOTO_IDS.map((id, idx) => (
          <Image key={id} src={getImgUrl(idx)} alt="" width={1} height={1} unoptimized />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center">
        <div className="pointer-events-none absolute left-1/2 top-[-3.05rem] z-30 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-stone-500 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]" />
        <div className="pointer-events-none absolute left-1/2 top-[-2.4rem] z-20 h-8 w-10 -translate-x-1/2">
          <svg
            className="h-full w-full text-stone-400 opacity-60 drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
            viewBox="0 0 40 32"
            aria-hidden="true"
          >
            <path d="M20 0 L0 32 M20 0 L40 32" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
        <div className="pointer-events-none absolute left-1/2 top-[-0.55rem] z-20 h-8 w-16 -translate-x-1/2 rounded-t-full border-[2px] border-b-0 border-stone-600/80 bg-transparent shadow-[0_2px_3px_rgba(0,0,0,0.12)]" />

        <div className="pointer-events-none absolute left-8 right-8 top-2 z-20 flex items-start justify-between md:left-10 md:right-10">
          {Array.from({ length: 20 }, (_, index) => (
            <span
              key={index}
              className="h-5 w-3 rounded-t-full border-[2px] border-b-0 border-stone-500/80 bg-gradient-to-b from-stone-400 to-stone-200 shadow-[0_1px_2px_rgba(0,0,0,0.18)]"
            />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-6 top-5 z-10 h-8 rounded-full bg-black/10 blur-xl md:inset-x-10" />

        <div className="mx-auto flex w-full origin-top cursor-default flex-col overflow-hidden rounded-t-[2.5rem] rounded-b-[1rem] border border-stone-200 bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] transition-transform duration-[2000ms] ease-in-out hover:rotate-[0.5deg]">
          <div className="group relative h-[480px] overflow-hidden bg-stone-100">
            <Image
              key={monthIdx}
              src={heroSrc}
              alt={MONTHS[monthIdx]}
              fill
              priority
              fetchPriority="high"
              unoptimized
              sizes="(max-width: 768px) 100vw, 56rem"
              onLoad={() => setIsReady(true)}
              className={`object-cover brightness-[0.6] contrast-[1.2] saturate-[1.1] opacity-0 transition-opacity duration-700 ${
                isReady ? "opacity-100" : "opacity-0"
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="pointer-events-none absolute bottom-10 left-10 z-10 select-none text-white md:left-12">
              <p className="mb-2 font-sans text-[10px] font-bold italic uppercase tracking-[0.4em] opacity-60">
                Archive Edition
              </p>
              <h1 className="font-serif text-[5.5rem] font-light leading-none tracking-tighter opacity-95 md:text-[9rem]">
                {year}
              </h1>
            </div>
          </div>

          <div className="bg-white p-10 md:p-14">
            <header className="mb-10 flex items-center justify-between">
              <button
                type="button"
                onMouseEnter={() => {
                  const img = new window.Image();
                  img.src = prevSrc;
                }}
                onClick={() => changeMonth(-1)}
                className="rounded-full p-4 text-stone-300 transition-all duration-300 hover:scale-110 hover:bg-stone-50 hover:text-stone-900 active:scale-95"
                aria-label="Previous month"
              >
                <Chevron direction="left" />
              </button>

              <h2 className="text-center text-5xl font-light italic tracking-tight text-stone-900 md:text-7xl lowercase first-letter:uppercase">
                {MONTHS[monthIdx]}
              </h2>

              <button
                type="button"
                onMouseEnter={() => {
                  const img = new window.Image();
                  img.src = nextSrc;
                }}
                onClick={() => changeMonth(1)}
                className="rounded-full p-4 text-stone-300 transition-all duration-300 hover:scale-110 hover:bg-stone-50 hover:text-stone-900 active:scale-95"
                aria-label="Next month"
              >
                <Chevron direction="right" />
              </button>
            </header>

            <div className="mb-10 text-center font-sans text-xs uppercase tracking-widest text-stone-200">
              Interactive Archive Grid
            </div>

            <div className="mb-8 flex items-center justify-between gap-4 border-b border-stone-100 pb-4">
              <span className="font-sans text-[10px] font-black uppercase tracking-[0.35em] text-stone-300">
                Selected: {selectedLabel}
              </span>
              <button
                type="button"
                onClick={() => {
                  setRangeStart(null);
                  setRangeEnd(null);
                }}
                className="font-sans text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 transition-colors hover:text-stone-900"
              >
                Click again to reset
              </button>
            </div>

            <div className="grid grid-cols-7 items-center gap-y-12 text-center">
              {DAYS.map((day) => (
                <span
                  key={day}
                  className="font-sans text-[9px] font-black tracking-[0.3em] text-stone-300"
                >
                  {day}
                </span>
              ))}

              {Array.from({ length: firstDayOfMonth }, (_, index) => (
                <div key={`empty-${index}`} />
              ))}

              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;
                const dateKey = toDateKey(year, monthIdx, day);
                const hasNote = Boolean(notes[dateKey]?.trim());
                const isStart = rangeStart === dateKey;
                const isEnd = rangeEnd === dateKey;
                const isSelected = isStart || isEnd;
                const inRange =
                  lowDay !== null && highDay !== null && day > lowDay && day < highDay;
                const isToday =
                  today.getDate() === day &&
                  today.getMonth() === monthIdx &&
                  today.getFullYear() === year;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleDaySelect(day)}
                    className="group relative flex h-6 items-center justify-center outline-none transition-all duration-500 hover:-translate-y-1.5 active:scale-95"
                  >
                    <span
                      className={`z-10 text-2xl transition-all duration-300 ${
                        isSelected
                          ? "scale-110 text-white"
                          : inRange
                            ? "text-stone-800"
                            : "text-stone-400 group-hover:font-medium group-hover:text-stone-900"
                      }`}
                    >
                      {day}
                    </span>
                    {isSelected ? (
                      <span className="absolute inset-0 mx-auto -top-3 h-12 w-12 rounded-full bg-stone-900 shadow-2xl" />
                    ) : inRange ? (
                      <span className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 bg-stone-100" />
                    ) : null}
                    {isToday ? (
                      <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                    ) : null}
                    {hasNote && !isSelected ? (
                      <span className="absolute -bottom-2.5 h-1.5 w-1.5 rounded-full bg-amber-200 shadow-sm" />
                    ) : null}
                    {!isSelected ? (
                      <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-stone-900 opacity-20 transition-all duration-300 group-hover:w-4" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-20 border-t border-stone-100 pt-10">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-sans text-[10px] font-black uppercase tracking-[0.4em] text-stone-300">
                  {rangeStart && rangeEnd
                    ? `Notes for ${MONTHS[monthIdx]} ${lowDay} -> ${highDay}`
                    : rangeStart
                      ? `Notes for ${MONTHS[monthIdx]} ${startNumber}`
                      : "Select a day or range"}
                </span>
              </div>

              <textarea
                className="h-32 w-full resize-none border-none bg-transparent font-serif text-3xl italic leading-relaxed text-stone-700 placeholder:text-stone-200 focus:outline-none"
                placeholder="Capture a thought..."
                value={notes[activeNoteKey] || ""}
                onChange={(event) => handleNoteChange(event.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
