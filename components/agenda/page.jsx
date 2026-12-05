"use client";

import {useState} from "react";

const days =[

  {
    name: "DAY 1",
    date: "Thu 10 . 12 . 2026",
    events: 
    [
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
    events: 
    [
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
    events: 
    [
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

// Moves the light to the mouse position
function followMouse(e){
  if (!window.matchMedia("(min-width: 768px)").matches) return;
  const box = e.currentTarget.getBoundingClientRect();
  const scale = box.width / e.currentTarget.offsetWidth;
  e.currentTarget.style.setProperty("--x", `${(e.clientX - box.left) / scale}px`);
  e.currentTarget.style.setProperty("--y", `${(e.clientY - box.top) / scale}px`);
}

// Order of the 3 cards on wide screens (DAY 1 sits in the middle)
const ORDER = ["md:order-2", "md:order-1", "md:order-3"];

function DayCard({ day, isMain, order }) {
  return (
    <div
      className={`flex flex-[0_0_100%] justify-center px-4.75 @container md:min-w-0 md:px-0 md:@container-normal ${order} ${
        isMain ? "md:flex-[490_1_0%]" : "md:flex-[360_1_0%]"
      }`}
    >
      <article
        onPointerMove={followMouse}
        className={`group flex w-full max-w-100.5 rounded-[20px] bg-[linear-gradient(#0e9ea1,#0c56f6)] p-px text-[length:clamp(10px,min(3.5cqw,14px,calc((100svh_-_160px)/38)),14px)] md:max-w-none md:cursor-default md:select-none md:[transition:transform_0.2s_ease] md:hover:[transform:scale(1.03)] ${
          isMain
            ? "md:min-h-[calc(540*100cqw/1242)] md:p-1 md:text-[length:max(10px,calc(16*100cqw/1242))]"
            : "md:min-h-[calc(442*100cqw/1242)] md:p-0.5 md:text-[length:max(9px,calc(12*100cqw/1242))]"
        }`}
      >
        <div
          className={`relative flex flex-1 flex-col overflow-hidden rounded-[19px] bg-[#02153b] ${
            isMain ? "md:rounded-2xl" : "md:rounded-[18px]"
          }`}
        >
          {/* light that follows the mouse */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_15em_at_var(--x,50%)_var(--y,100%),rgb(22_74_120/0.65),rgb(17_62_103/0.25)_55%,transparent)] [transition:opacity_0.2s] md:opacity-0 md:group-hover:opacity-100" />

          <div className="relative flex flex-1 flex-col px-[1.5em] py-[2.2em] md:px-[2.2em] md:py-[1.8em]">
            <h3
              className={`mx-auto w-fit bg-[linear-gradient(to_right,#0e9ea1_40%,#0c56f6)] bg-clip-text text-[2em] font-bold leading-[1.25] text-transparent [transition:color_0.2s] md:group-has-[article:hover]/track:text-white md:group-hover:text-transparent! ${
                isMain ? "" : "md:text-[1.67em] md:text-white"
              }`}
            >
              {day.name}
            </h3>
            <p
              className={`mb-[1.8em] text-center text-[1.1em] text-[#8fe8f5] ${
                isMain ? "md:mb-[3.4em] md:text-[0.9em]" : "md:text-[1em]"
              }`}
            >
              {day.date}
            </p>
            <ul className="flex flex-1 flex-col justify-between md:flex-[0_1_0%]">
              {day.events.map(([time, label], i) => (
                <li
                  key={i}
                  className={`flex items-start justify-between gap-[1em] py-[0.75em] leading-normal ${
                    isMain ? "" : "md:py-[0.6em]"
                  }`}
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

export default function Agenda() {
  const [active, setActive] = useState(0); // day shown on small screens
  const [startX, setStartX] = useState(null);
  const [drag, setDrag] = useState(0);

  const goTo = (index) => setActive(Math.max(0, Math.min(index, days.length - 1)));

  function startDrag(e) {
    if (window.matchMedia("(min-width: 768px)").matches) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setStartX(e.clientX);
  }

  function moveDrag(e) {
    if (startX !== null) setDrag(e.clientX - startX);
  }

  function endDrag() {
    if (drag < -50) goTo(active + 1);
    if (drag > 50) goTo(active - 1);
    setStartX(null);
    setDrag(0);
  }

  function pressKey(e) {
    if (e.key === "ArrowRight") goTo(active + 1);
    if (e.key === "ArrowLeft") goTo(active - 1);
  }

  return (
    <section
      id="agenda"
      className="w-full bg-[#02153b]  mb-40 py-6 font-[family-name:Satoshi,sans-serif] text-white md:px-4 md:py-8"
    >
      <div className="mx-auto md:max-w-[clamp(944px,calc((100svh_-_150px)*2.3),1242px)] md:@container">
        <h2 className="mx-auto mb-4 max-w-110 px-4.75 text-[32px] font-bold md:mb-6 md:max-w-none md:px-0">
          <span className="hidden md:inline capitalize"> event’s </span>
          <span className="md:lowercase md:text-[#22f5ff]">Agenda</span>
        </h2>

        {/* slider on phone and tablet, 3 columns from md up */}
        <div
          className="cursor-grab touch-pan-y select-none overflow-hidden outline-none md:cursor-auto md:select-auto md:overflow-visible"
          tabIndex={0}
          aria-label="Event days"
          onKeyDown={pressKey}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className={`group/track flex translate-x-(--slide) md:items-center md:justify-center md:gap-4 md:translate-x-0 ${
              startX === null
                ? "[transition:transform_0.5s_ease-out]"
                : "cursor-grabbing transition-none"
            }`}
            style={{ "--slide": `calc(${-active * 100}% + ${drag}px)` }}
          >
            {days.map((day, index) => (
              <DayCard
                key={day.name}
                day={day}
                isMain={index === 0}
                order={ORDER[index]}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-2 md:hidden">
          {days.map((day, index) => (
            <button
              key={day.name}
              type="button"
              aria-label={day.name}
              aria-current={index === active}
              onClick={() => goTo(index)}
              className={`size-3 cursor-pointer rounded-full border ${
                index <= active
                  ? "border-transparent bg-[#0e9ea1]"
                  : "border-[#56657f]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}