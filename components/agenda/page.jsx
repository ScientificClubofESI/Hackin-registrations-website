"use client"; // this component reacts to touch and mouse dragging

import { useState } from "react"; // lets the component remember values

// ============================================================
// PART 1 - DATA: the text of the agenda. Change times here.
// ============================================================
const days = [
  {
    name: "DAY 1",
    date: "Thu 10 . 12 . 2026",
    events: [
      ["5:45 PM - 6:30 PM", "Check-In"],
      ["6:30 PM - 6:50 PM", "Opening Ceremony & challenge announcement"],
      ["6:50 PM - 8 PM", "Activities"],
      ["8 PM - 9 PM", "Break"],
      ["9 PM - 11 PM", "Competition Kickoff"],
      ["11 PM", "Workshop1: build your first chatbot"],
    ],
  },
  {
    name: "DAY 2",
    date: "Fri 11 . 12 . 2026",
    events: [
      ["12 AM - 1 AM", "Midnight break + activities"],
      ["1 AM - 7 AM", "Hacking continues"],
      ["7 AM - 8 AM", "Breakfast"],
      ["12 PM", "Break and Friday prayer"],
      ["4:30 PM", "Coffee break"],
      ["6:30 PM", "Workshop2: Git and GitHub"],
      ["8 PM", "Break"],
      ["12 AM - 1 AM", "Midnight break + activities"],
    ],
  },
  {
    name: "DAY 3",
    date: "Sat 12 . 12 . 2026",
    events: [
      ["1 AM - 7 AM", "Hacking continues"],
      ["7 AM - 8 AM", "Breakfast"],
      ["8 AM - 8:30 AM", "Workshop3: How to pitch your idea!"],
      ["10 AM", "Submission"],
      ["11 AM - 12 PM", "Final presentations: phase1"],
      ["12 PM - 1 PM", "Break"],
      ["1 PM - 3 PM", "Final presentations: phase2"],
      ["3 PM - 3:30 PM", "Break + evaluation"],
      ["3:30 PM", "Closing ceremony + cleaning"],
    ],
  },
];

// ============================================================
// PART 2 - ONE DAY CARD
// ============================================================
// Every size inside the card is in "em", which follows the card font size.
// So when the card shrinks, its text and spacing shrink with it.
function DayCard({ day, isMain }) {
  return (
    // Slot: full width on phone. On desktop: 490 (main) or 360 (side) out of 1280
    <div
      className={`flex w-full shrink-0 px-[19px] [container-type:inline-size] lg:shrink lg:px-0 lg:[container-type:normal] ${
        isMain ? "lg:order-2 lg:w-[38.28%]" : "lg:w-[28.125%]"
      } ${day.name === "DAY 2" ? "lg:order-1" : ""} ${day.name === "DAY 3" ? "lg:order-3" : ""}`}
    >
      {/* Outer box = gradient border. "group" lets the inside react to hover */}
      <article
        className={`group flex w-full rounded-[30px] bg-linear-to-b from-[#0E9EA1] to-[#0C56F6] p-px text-[clamp(11px,3.5cqw,20px)] ${
          isMain
            ? "lg:min-h-[calc(540*100cqw/1280)] lg:rounded-[calc(20*100cqw/1280)] lg:p-[calc(4*100cqw/1280)] lg:text-[calc(16*100cqw/1280)]"
            : "lg:min-h-[calc(442*100cqw/1280)] lg:rounded-[5px] lg:p-[2px] lg:text-[max(10px,calc(12*100cqw/1280))]"
        }`}
      >
        <div
          className={`relative flex w-full flex-col overflow-hidden rounded-[29px] bg-[#02163a] ${
            isMain ? "lg:rounded-[calc(16*100cqw/1280)]" : "lg:rounded-[3px]"
          }`}
        >
          {/* Light at the bottom: always on phone and main card, on hover for side cards */}
          <div
            className={`absolute inset-0 bg-[radial-gradient(ellipse_at_50%_105%,#16456b,transparent_65%)] transition-opacity duration-500 ${
              isMain ? "" : "lg:opacity-0 lg:group-hover:opacity-100"
            }`}
          />

          <div className="relative flex grow flex-col px-[1.5em] py-[2.2em] lg:px-[2.2em] lg:py-[1.8em]">
            {/* Day name: "DAY" green going to blue. Side cards are white until hover */}
            <h3
              className={`mx-auto w-fit bg-linear-to-r from-[#0E9EA1] from-40% to-[#0C56F6] bg-clip-text text-center text-[2em] leading-tight font-bold transition-colors duration-500 ${
                isMain ? "text-transparent" : "text-transparent lg:text-[1.67em] lg:text-white lg:group-hover:text-transparent"
              }`}
            >
              {day.name}
            </h3>
            <p className={`text-center text-[#8fe8f5] ${isMain ? "mb-[1.8em] text-[1.1em] lg:mb-[3.4em] lg:text-[0.9em]" : "mb-[1.8em] text-[1.1em] lg:text-[1em]"}`}>
              {day.date}
            </p>

            {/* Events: map creates one row for each event */}
            {/* On small screens the rows spread out to fill the whole card */}
            <ul className="flex grow flex-col justify-between lg:grow-0 lg:justify-start">
              {day.events.map(([time, label], i) => (
                <li
                  key={i}
                  className={`flex items-start justify-between gap-[1em] py-[0.75em] ${isMain ? "" : "lg:py-[0.67em]"}`}
                >
                  <span className="whitespace-nowrap">{time}</span>
                  <span className="text-right text-[#9a9fab]">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

// ============================================================
// PART 3 - DOTS: they only SHOW the position (not clickable)
// ============================================================
function Dots({ active }) {
  return (
    <div className="mt-6 flex justify-center gap-2 lg:hidden" aria-hidden="true">
      {days.map((day, index) => (
        <span
          key={day.name}
          className={`size-3 rounded-full border transition-colors duration-500 ${
            index <= active ? "border-transparent bg-[#0E9EA1]" : "border-[#56657f]"
          }`}
        />
      ))}
    </div>
  );
}

// ============================================================
// PART 4 - THE SECTION: puts everything together
// ============================================================
export default function Agenda() {
  const [active, setActive] = useState(0); // phone: which day is on screen (0 = Day 1)
  const [startX, setStartX] = useState(null); // where the drag started
  const [drag, setDrag] = useState(0); // how far the finger or mouse has moved

  // "Pointer" events work with a finger, a mouse and a pen
  function startDrag(e) {
    if (window.innerWidth >= 1024) return; // no dragging on desktop
    e.currentTarget.setPointerCapture(e.pointerId);
    setStartX(e.clientX);
  }

  function moveDrag(e) {
    if (startX !== null) setDrag(e.clientX - startX); // the card follows you
  }

  function endDrag() {
    if (drag < -50) setActive(Math.min(active + 1, days.length - 1)); // next day
    if (drag > 50) setActive(Math.max(active - 1, 0)); // previous day
    setStartX(null);
    setDrag(0);
  }

  // Keyboard users can change the day with the arrow keys
  function pressKey(e) {
    if (e.key === "ArrowRight") setActive(Math.min(active + 1, days.length - 1));
    if (e.key === "ArrowLeft") setActive(Math.max(active - 1, 0));
  }

  // Classes without a prefix are for small screens, "lg:" means desktop
  return (
    <section
      id="agenda"
      className="w-full bg-[#02163a] py-12 text-white lg:px-10 lg:py-20"
      style={{ fontFamily: "Satoshi, sans-serif" }}
    >
      {/* Loads the Satoshi variable font */}
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap"
        precedence="default"
      />

      {/* Frame: at most 1280px wide, centered */}
      <div className="mx-auto max-w-[1280px]">
        <h2 className="mb-7 px-[19px] text-[32px] font-bold lg:mb-12 lg:px-0">
          <span className="hidden lg:inline">Event’s </span>
          <span className="lg:lowercase lg:text-[#22f5ff]">Agenda</span>
        </h2>

        {/* Small screens: drag area. Desktop: container used to scale the cards */}
        <div
          className="cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing lg:cursor-auto lg:overflow-visible lg:select-auto lg:[container-type:inline-size]"
          tabIndex={0}
          aria-label="Event days"
          onKeyDown={pressKey}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className={`flex translate-x-(--slide) lg:translate-x-0 lg:items-center lg:justify-between ${
              startX === null ? "transition-transform duration-500 ease-out" : ""
            }`}
            style={{ "--slide": `calc(${-active * 100}% + ${drag}px)` }}
          >
            {days.map((day, index) => (
              <DayCard key={day.name} day={day} isMain={index === 0} />
            ))}
          </div>
        </div>

        <Dots active={active} />
      </div>
    </section>
  );
}
