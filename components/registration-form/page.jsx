"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SuccessPopup from "@/components/success-popup/page";
import { submitRegistration } from "@/app/register/actions";

const UNIVERSITIES = ["ESI Alger", "ESI SBA", "USTHB", "ENSTA", "Autre"];

const STUDY_YEARS = ["1CP/L1", "2CP/L2", "1CS/L3", "2CS/M1", "3CS/M2", "Autre"];

const ROLES = ["Participant only", "Organizer only", "Organizer & Participant"];

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

const TEAM_ANSWERS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const LAST_STEP = 4;

export default function RegistrationForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState("next");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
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

  const isParticipantRole =
    form.role === "Participant only" ||
    form.role === "Organizer & Participant";

  const requiredFields = [
    form.firstName,
    form.lastName,
    form.email,
    form.phone,
    form.university,
    form.studyYear,
    form.resident,
    form.role,
    ...(isParticipantRole
      ? [
          form.level,
          form.skills,
          form.teamUp,
          ...(form.teamUp === "yes" ? [form.teammates] : []),
        ]
      : []),
  ];

  const filledRequiredCount = requiredFields.filter(
    (val) => val.trim() !== ""
  ).length;
  const progressPercent = Math.round(
    (filledRequiredCount / requiredFields.length) * 100
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "role" && value === "Organizer only"
        ? { level: "", skills: "", teamUp: "", teammates: "" }
        : {}),
      ...(name === "teamUp" && value === "no" ? { teammates: "" } : {}),
    }));
  };

  const handleNext = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (step < LAST_STEP) {
      setDirection("next");
      setStep((prev) => prev + 1);
    } else {
      setIsSubmitting(true);
      try {
        const result = await submitRegistration(form);
        if (result?.ok) {
          setDone(true);
        } else {
          setSubmitError(
            result?.error || "Something went wrong. Please try again."
          );
        }
      } catch {
        setSubmitError("Network error. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleBack = () => {
    if (step === 1) {
      router.push("/");
    } else {
      setDirection("back");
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
        <div
          key={`heading-${step}`}
          className={`step-heading step-animate-${direction}`}
        >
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
        </div>

        <form className="details-form" onSubmit={handleNext}>
          <div
            key={`fields-${step}`}
            className={`fields step-animate-${direction}`}
          >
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

                <div
                  className={`conditional-fields ${isParticipantRole ? "is-open" : ""}`}
                  aria-hidden={!isParticipantRole}
                >
                  <div className="conditional-fields-inner">
                    <label className="field">
                      <span>
                        How would you describe your experience level? <b>*</b>
                      </span>
                      <select
                        name="level"
                        value={form.level}
                        onChange={handleChange}
                        required={isParticipantRole}
                        disabled={!isParticipantRole}
                        tabIndex={isParticipantRole ? 0 : -1}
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
                        required={isParticipantRole}
                        disabled={!isParticipantRole}
                        tabIndex={isParticipantRole ? 0 : -1}
                      />
                    </label>
                  </div>
                </div>
              </>
            )}

            {/* ---------- STEP 4: TEAMS & SUGGESTION ---------- */}
            {step === 4 && (
              <>
                {isParticipantRole && (
                  <>
                    <label className="field">
                      <span>
                        Is there someone you&apos;d particularly like to be
                        teamed up with? <b>*</b>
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
                  </>
                )}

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

          {submitError && (
            <p className="submit-error" role="alert">
              {submitError}
            </p>
          )}

          <div className="progress-meta">
            <span>
              Step {step} of {LAST_STEP}
            </span>
            <span className="progress-percent">{progressPercent}%</span>
          </div>

          <div className="progress-track">
            <div
              className={`progress-fill ${progressPercent === 100 ? "is-complete" : ""}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="action-button action-button-back"
              onClick={handleBack}
              disabled={isSubmitting}
            >
              <svg viewBox="0 0 24 12">
                <path d="M23 6H2M7 1L2 6l5 5" />
              </svg>
              {step === 1 ? "Go home" : "Back"}
            </button>

            <button
              type="submit"
              className="action-button action-button-next"
              disabled={isSubmitting}
            >
              {step === LAST_STEP
                ? isSubmitting
                  ? "Submitting..."
                  : "Submit"
                : "Next"}
              <svg viewBox="0 0 24 12">
                <path d="M1 6h21M17 1l5 5-5 5" />
              </svg>
            </button>
          </div>
        </form>
      </section>

      {isSubmitting && (
        <div className="waiting-overlay" role="status" aria-live="polite">
          <div className="waiting-card">
            <div className="waiting-spinner" aria-hidden="true" />
            <h2 className="waiting-title">
              Submitting <span className="accent">Registration...</span>
            </h2>
            <p className="waiting-text">
              Please wait while we save your details.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}