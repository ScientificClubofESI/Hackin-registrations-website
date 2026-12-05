"use client";

import { useState } from "react";
import SuccessPopup from "@/components/success-popup/page";

const UNIVERSITIES = ["ESI Alger", "ESI SBA", "USTHB", "ENSTA", "Autre"];

const STUDY_YEARS = ["1CP/L1", "2CP/L2", "1CS/L3", "2CS/M1", "3CS/M2", "Autre"];

const ROLES = ["Participant only", "Organizer only", "Organizer & Participant"];

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

// progress bar width (%) for each step
const TEAM_ANSWERS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const PROGRESS = [14, 35, 67, 97];
const LAST_STEP = 4;

export default function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    university: "",
    studyYear: "",
    resident: "",
    role: "",
    motivation: "",
    level: "",
    skills: "",
    teamUp: "",
    teammates: "",
    extra: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = (e) => {
    e.preventDefault();

    if (step < LAST_STEP) {
      setStep((prev) => prev + 1);
    } else {
      // last step reached: send the data to your backend here, then show the success page
      console.log("Form data:", form);
      setDone(true);
    }
  };

  const handleBack = () => {
    if (step === 1) {
      window.location.assign("/");
    } else {
      setStep((prev) => prev - 1);
    }
  };

  if (done) {
    return <SuccessPopup />;
  }

  return (
    <main className="registration-page">
      <div className="background-effects" aria-hidden="true">
        <div className="top-blur" />
        <div className="bottom-left-blur" />
        <div className="bottom-right-blur" />
      </div>

      <img src="/hackin.png" alt="Hackin" className="brand-logo" />

      <section className="details-card">
        {step === 1 ? (
          <img
            src="/BASIC%20DETAILS.png"
            alt="Basic Details"
            className="section-heading"
          />
        ) : step === 2 ? (
          <h2 className="section-title">Education</h2>
        ) : step === 3 ? (
          <h2 className="section-title">
            <span className="accent">{"Skills & "}</span>
            Participation
          </h2>
        ) : (
          <h2 className="section-title">
            <span className="accent">{"Teams & "}</span>
            Suggestion
          </h2>
        )}

        <form className="details-form" onSubmit={handleNext}>
          <div className="fields">
            {/* ---------- STEP 1: BASIC DETAILS ---------- */}
            {step === 1 && (
              <>
                <label className="field">
                  <span>
                    First name <b>*</b>
                  </span>
                  <input
                    name="firstName"
                    placeholder="First name..."
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="field">
                  <span>
                    Last name <b>*</b>
                  </span>
                  <input
                    name="lastName"
                    placeholder="Last name..."
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="field">
                  <span>
                    Email <b>*</b>
                  </span>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address..."
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="field">
                  <span>
                    Phone number <b>*</b>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number..."
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </label>
              </>
            )}

            {/* ---------- STEP 2: EDUCATION ---------- */}
            {step === 2 && (
              <>
                <label className="field">
                  <span>
                    University <b>*</b>
                  </span>
                  <select
                    name="university"
                    value={form.university}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Click to choose your university...
                    </option>
                    {UNIVERSITIES.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>
                    Study year <b>*</b>
                  </span>
                  <select
                    name="studyYear"
                    value={form.studyYear}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Click to select your year of study...
                    </option>
                    {STUDY_YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>
                    Do you reside in Al-Alia residence? <b>*</b>
                  </span>
                  <select
                    name="resident"
                    value={form.resident}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Click to choose your answer...
                    </option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </label>
              </>
            )}

            {/* ---------- STEP 3: SKILLS & PARTICIPATION ---------- */}
            {step === 3 && (
              <>
                <label className="field">
                  <span>
                    Do you wanna be: <b>*</b>
                  </span>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Click to select your role...
                    </option>
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>Why do you want to be participant/organizer in HackIn ?</span>
                  <input
                    name="motivation"
                    placeholder="Motivation message"
                    value={form.motivation}
                    onChange={handleChange}
                  />
                </label>

                <label className="field">
                  <span>
                    How would you describe your experience level? <b>*</b>
                  </span>
                  <select
                    name="level"
                    value={form.level}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Click to select your level...
                    </option>
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>
                    Tell us about your skills and the technologies or tools
                    you&apos;ve worked with : <b>*</b>
                  </span>
                  <textarea
                    name="skills"
                    placeholder="Let us know about your skills and tools you worked on..."
                    value={form.skills}
                    onChange={handleChange}
                    required
                  />
                </label>
              </>
            )}

            {/* ---------- STEP 4: TEAMS & SUGGESTION ---------- */}
            {step === 4 && (
              <>
                <label className="field">
                  <span>
                    Is there someone you&apos;d particularly like to be teamed
                    up with? <b>*</b>
                  </span>
                  <select
                    name="teamUp"
                    value={form.teamUp}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Click to choose your answer...
                    </option>
                    {TEAM_ANSWERS.map((a) => (
                      <option key={a.value} value={a.value}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>
                    Give your teammate(s) full name(s)? <b>*</b>
                  </span>
                  <small className="field-hint">
                    (Your teammates should fill the hackin registration form
                    too)
                  </small>
                  <input
                    name="teammates"
                    placeholder="Teammates full names..."
                    value={form.teammates}
                    onChange={handleChange}
                    required={form.teamUp === "yes"}
                    disabled={form.teamUp === "no"}
                  />
                </label>

                <label className="field">
                  <span>Anything to add?</span>
                  <textarea
                    name="extra"
                    placeholder="Suggestions / Expectations...."
                    value={form.extra}
                    onChange={handleChange}
                  />
                </label>
              </>
            )}
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${PROGRESS[step - 1]}%` }}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="action-button"
              onClick={handleBack}
            >
              <svg viewBox="0 0 24 12">
                <path d="M23 6H2M7 1L2 6l5 5" />
              </svg>
              {step === 1 ? "Go home" : "Back"}
            </button>

            <button type="submit" className="action-button">
              Next
              <svg viewBox="0 0 24 12">
                <path d="M1 6h21M17 1l5 5-5 5" />
              </svg>
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}