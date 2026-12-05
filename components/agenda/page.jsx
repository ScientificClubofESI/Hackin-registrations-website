"use client"; // this component reacts to clicks, hover and touch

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
// PART 2 - ONE DAY CARD: sizes, borders, colors, text
// ============================================================
function DayCard({ day, isBig, order, onHover }) {
  // day    = the day to show (name, date, events)
  // isBig  = true when this card is the enlarged one (desktop)
  // order  = its position on desktop (left, middle, right)
  // onHover = what to do when the mouse enters the card
  return (
    // Slot: one full screen on phone, one card on desktop
    <div
      onMouseEnter={onHover}
      className={`flex w-full shrink-0 px-[19px] transition-all duration-500 ease-in-out lg:shrink lg:px-0 ${order} ${
        isBig ? "lg:min-h-[540px] lg:w-[490px]" : "lg:min-h-[442px] lg:w-[360px]"
      }`}
    >
      {/* Outer box = gradient border, inner box = card */}
      <article
        className={`flex w-full rounded-[30px] bg-linear-to-b from-[#0E9EA1] to-[#0C56F6] p-px transition-all duration-500 ${
          isBig ? "lg:rounded-[20px] lg:p-[4px]" : "lg:rounded-[5px] lg:p-[2px]"
        }`}
      >
        <div
          className={`w-full rounded-[29px] bg-[radial-gradient(circle_at_60%_110%,#0c2c6e,#02163a_65%)] px-[18px] py-7 transition-all duration-500 lg:px-[30px] ${
            isBig ? "lg:rounded-[16px]" : "lg:rounded-[3px] lg:py-5"
          }`}
        >
          {/* Day name with a gradient text color. Small desktop cards are white */}
          <h3
            className={`bg-linear-to-r from-[#0E9EA1] to-[#0C56F6] bg-clip-text text-center text-[25px] font-bold text-transparent transition-all duration-500 ${
              isBig ? "lg:text-[32px]" : "lg:bg-none lg:text-xl lg:text-white"
            }`}
          >
            {day.name}
          </h3>
          {/* Date. The space under it is smaller for long days */}
          <p
            className={`mb-6 text-center text-sm text-[#8fe8f5] transition-all duration-500 ${
              isBig ? (day.events.length > 6 ? "lg:mb-6" : "lg:mb-12") : "lg:text-xs"
            }`}
          >
            {day.date}
          </p>
          {/* Events: map creates one row for each event */}
          <ul>
            {day.events.map(([time, label], i) => (
              <li
                key={i}
                className={`flex justify-between gap-3 py-[9px] text-xs transition-all duration-500 ${
                  isBig
                    ? day.events.length > 6
                      ? "lg:py-2 lg:text-[15px]"
                      : "lg:py-3 lg:text-base"
                    : "lg:py-2"
                }`}
              >
                <span className="whitespace-pre">{time}</span>
                <span className="text-right text-[#9a9fab]">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

// ============================================================
// PART 3 - DOTS: the buttons under the card on phone
// ============================================================
function Dots({ days, active, onSelect }) {
  return (
    <div className="mt-6 flex justify-center gap-2 lg:hidden">
      {days.map((day, index) => (
        <button
          key={day.name}
          type="button"
          aria-label={day.name}
          aria-pressed={index === active}
          onClick={() => onSelect(index)}
          className={`size-3 rounded-full ${
            index === active ? "bg-linear-to-b from-[#0E9EA1] to-[#0C56F6]" : "border border-[#56657f]"
          }`}
        />
      ))}
    </div>
  );
}

// ============================================================
// PART 4 - THE SECTION: puts everything together
// ============================================================
// On desktop the order is: Day 2 (left), Day 1 (middle), Day 3 (right)
const desktopOrder = ["lg:order-2", "lg:order-1", "lg:order-3"];

export default function Agenda() {
  // 2. STATE (0 = Day 1, 1 = Day 2, 2 = Day 3)
  const [active, setActive] = useState(0); // phone: the card on screen
  const [big, setBig] = useState(0); // desktop: the enlarged card
  const [touchX, setTouchX] = useState(null); // phone: where a swipe started

  // Runs when the finger leaves the screen.
  // Moving more than 50px left shows the next day, right shows the previous one.
  // Math.min and Math.max stop at the last and first day.
  function endSwipe(e) {
    if (touchX === null) return;
    const distance = e.changedTouches[0].clientX - touchX;
    if (distance < -50) setActive(Math.min(active + 1, days.length - 1));
    if (distance > 50) setActive(Math.max(active - 1, 0));
    setTouchX(null);
  }

  // 3. DESIGN: classes without a prefix are for phones, "lg:" means desktop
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
        {/* Title: "Agenda" on phone, "Event’s agenda" on desktop */}
        <h2 className="mb-7 px-[17px] text-[32px] font-bold lg:mb-12 lg:px-0">
          <span className="hidden lg:inline">Event’s </span>
          <span className="lg:lowercase lg:text-[#22f5ff]">Agenda</span>
        </h2>

        {/* Phone: a sliding window. Desktop: the 1280 x 540 frame */}
        <div
          className="overflow-hidden lg:overflow-visible"
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={endSwipe}
        >
          {/* Track holding the 3 cards. On phone it slides sideways.
              On desktop, leaving it with the mouse makes Day 1 big again */}
          <div
            className="flex translate-x-(--slide) transition-transform duration-500 ease-in-out lg:min-h-[540px] lg:translate-x-0 lg:items-center lg:justify-between lg:gap-4"
            style={{ "--slide": `-${active * 100}%` }}
            onMouseLeave={() => setBig(0)}
          >
            {days.map((day, index) => (
              <DayCard
                key={day.name}
                day={day}
                isBig={index === big}
                order={desktopOrder[index]}
                onHover={() => setBig(index)}
              />
            ))}
          </div>
        </div>

        {/* Dots under the card (phone only) */}
        <Dots days={days} active={active} onSelect={setActive} />
      </div>
    </section>
  );
}
