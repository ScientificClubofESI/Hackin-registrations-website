"use client";
import { useState } from "react";
import "./style.css";

const days=[

  {
    name: "DAY 1" ,
    date: "Thu 10 . 12 . 2026" ,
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
    name: "DAY 2" ,
    date: "Fri 11 . 12 . 2026" ,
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
    name: "DAY 3" ,
    date: "Sat 12 . 12 . 2026" ,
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

// moves the light to the mouse position

function followMouse(e){
  if (!window.matchMedia("(min-width: 1024px)").matches) return;
  const box = e.currentTarget.getBoundingClientRect();
  const scale = box.width/e.currentTarget.offsetWidth ;
  e.currentTarget.style.setProperty("--x", `${(e.clientX - box.left)/scale}px`);
  e.currentTarget.style.setProperty("--y", `${(e.clientY - box.top)/scale}px`);
}

function DayCard({day, isMain}){
  return (
    <div className={`agenda-slide ${isMain ? "is-main" : ""}`}>
      <article className="agenda-card" onPointerMove={followMouse}>
        <div className="agenda-inner">
          <div className="agenda-light"/>
          <div className="agenda-content">

            <h3 className="agenda-day">
              {day.name}
            </h3>

            <p className="agenda-date">
              {day.date}
            </p>

            <ul className="agenda-list">
              {day.events.map(([time, label], i) => (
                <li key={i}>
                  <span className="agenda-time">
                    {time}
                  </span>
                  <span className="agenda-label">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Agenda(){
  const [active, setActive] = useState(0); // day shown on small screens
  const [startX, setStartX] = useState(null);
  const [drag, setDrag] = useState(0);
  const goTo = (index) => setActive(Math.max(0, Math.min(index, days.length - 1)));

  function startDrag(e) {
    if (window.matchMedia("(min-width: 1024px)").matches) return;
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
    <section id="agenda" className="agenda">
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap"
        precedence="default"
      />

      <div className="agenda-frame">
        <h2 className="agenda-title">
          <span className="agenda-events">
            Event’s 
          </span>
          <span className="agenda-accent">
            Agenda
          </span>
        </h2>

        <div
          className="agenda-window"
          tabIndex={0}
          aria-label="Event days"
          onKeyDown={pressKey}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className={`agenda-track ${startX === null ? "" : "is-dragging"}`}
            style={{ "--slide": `calc(${-active * 100}% + ${drag}px)` }}
          >
            {days.map((day, index) => (
              <DayCard key={day.name} day={day} isMain={index === 0} />
            ))}
          </div>
        </div>

        <div className="agenda-dots">
          {days.map((day, index) => (
            <button
              key={day.name}
              type="button"
              aria-label={day.name}
              aria-current={index === active}
              className={index <= active ? "is-filled" : ""}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
