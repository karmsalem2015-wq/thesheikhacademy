"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Languages,
  Landmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  Search,
  Gift,
  Minus,
  Plus,
} from "lucide-react";
import {
  contact as defaultContact,
  programs as defaultPrograms,
  pricingPlans, type PricingDuration,
  type ContactInfo,
  type ProgramGroup,
} from "./content";

import { coursePageRoutes } from "./courses/course-routes";
import { HELP_ME_CHOOSE, bookingPlanLabel } from "./booking";

const DEFAULT_COUNTRY = "US";

function CountryFlag({ code }: { code: string }) {
  return (
    <img className="country-flag" src={`/flags/${code}.svg`} width={24} height={16}
      alt="" loading="lazy" decoding="async" />
  );
}

const COUNTRY_ALIASES: Record<string, string> = {
  US: "USA America امريكا", GB: "UK Britain England بريطانيا انجلترا",
  AE: "UAE", SA: "KSA", TR: "Turkey", PS: "Palestine فلسطين",
};

function searchKey(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[٠-٩]/g, (n) => String(n.charCodeAt(0) - 1632))
    .replace(/[.\s'’‑-]/g, "");
}

type Gender = "Male" | "Female";
type OpenMenu = null | "country" | "course";

interface SubmissionSuccess {
  reference: string;
  firstName: string;
  course: string;
  tutorGender: Gender;
  email: string;
  emailDelivery: string;
}

/** Signature Academy 8-point Rub el Hizb geometric star emblem */
function AcademyStarSvg() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
    >
      <path d="M16 2 20.3 6.3H25.7V11.7L30 16 25.7 20.3V25.7H20.3L16 30 11.7 25.7H6.3V20.3L2 16 6.3 11.7V6.3H11.7Z" />
      <path
        d="m16 7.5 2.4 6.1L24.5 16l-6.1 2.4L16 24.5l-2.4-6.1L7.5 16l6.1-2.4Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default function TrialConcierge({
  programs = defaultPrograms,
  contact = defaultContact,
  dialCodes,
  readBookingSelection = false,
}: {
  programs?: readonly ProgramGroup[];
  contact?: ContactInfo;
  dialCodes: readonly (readonly [string, string])[];
  readBookingSelection?: boolean;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [activeTrack, setActiveTrack] = useState("");
  const [course, setCourse] = useState(HELP_ME_CHOOSE);
  const [plan, setPlan] = useState("");
  const [duration, setDuration] = useState<PricingDuration>(30);
  const [studentGender, setStudentGender] = useState<Gender | "">("");
  const [tutorGender, setTutorGender] = useState<Gender | "">("");
  const [studentAge, setStudentAge] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY);
  const [whatsapp, setWhatsapp] = useState("");
  const [phoneRules, setPhoneRules] = useState<typeof import("./lib/trial-phone") | null>(null);
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");

  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [countryQuery, setCountryQuery] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [handoff, setHandoff] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const courseTriggerRef = useRef<HTMLButtonElement>(null);
  const courseMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!readBookingSelection) return;
    const params = new URLSearchParams(window.location.search);
    const chosen = coursePageRoutes.find(c => c.pageSlug === params.get("course"));
    if (chosen) {
      setCourse(chosen.title);
      setActiveTrack(chosen.trackSlug);
    }
    const chosenPlan = params.get("plan");
    if (pricingPlans.some(p => p.id === chosenPlan)) setPlan(chosenPlan!);
    const minutes = Number(params.get("duration"));
    if (minutes === 30 || minutes === 45 || minutes === 60) setDuration(minutes);
  }, [readBookingSelection]);

  useEffect(() => {
    if (step === 2 && !phoneRules) {
      // Load numbering plans only when contact details are needed.
      import("./lib/trial-phone").then(setPhoneRules).catch(() => {
        // Submission retries the import, and the API always validates independently.
      });
    }
  }, [step, phoneRules]);

  function editPhone(raw: string, commit = false) {
    if (!phoneRules) {
      setWhatsapp(raw);
      return;
    }
    const input = phoneRules.cleanPhoneInput(raw);
    const result = phoneRules.checkTrialPhone(input, countryCode);
    if (!commit && !result.valid && result.tooLong && input.length > whatsapp.length) {
      // Reject the edit as a whole instead of truncating a pasted number into another number.
      if (input.length > whatsapp.length + 1) setWhatsapp("");
      setFieldErrors((prev) => ({ ...prev, whatsapp: result.error }));
      return;
    }
    setWhatsapp(result.valid ? result.national : input);
    setFieldErrors((prev) => ({
      ...prev, whatsapp: commit && input && !result.valid ? result.error : "",
    }));
  }

  useEffect(() => {
    if (!openMenu) return;
    function onPointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (!cardRef.current?.contains(target)) {
        setOpenMenu(null);
        return;
      }
      const inDropdown = (target as Element).closest?.("[data-dropdown]");
      if (!inDropdown) setOpenMenu(null);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  useEffect(() => {
    if (openMenu !== "course") return;
    const menu = courseMenuRef.current;
    const option = menu?.querySelector<HTMLButtonElement>('[aria-selected="true"]') ??
      menu?.querySelector<HTMLButtonElement>('[role="option"]');
    if (option) {
      option.focus({ preventScroll: true });
      option.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [openMenu]);

  // The selector is only needed on the contact step.
  const countries = useMemo(() => {
    if (step !== 2) return [];
    const en = new Intl.DisplayNames("en", { type: "region" });
    const ar = new Intl.DisplayNames("ar", { type: "region" });
    return dialCodes.map(([code, dial]) => {
      const name = en.of(code) || code;
      return {
        code, dial, name,
        terms: [name, ar.of(code) || "", code, ...(COUNTRY_ALIASES[code]?.split(" ") ?? [])].map(searchKey),
      };
    }).sort((a, b) => Number(b.code === DEFAULT_COUNTRY) - Number(a.code === DEFAULT_COUNTRY) || a.name.localeCompare(b.name, "en"));
  }, [dialCodes, step]);

  const currentCountry = countries.find((c) => c.code === countryCode);
  const filteredCountries = useMemo(() => {
    const q = searchKey(countryQuery).replace(/^00/, "+");
    if (!q) return countries;
    if (/^\+?\d+$/.test(q)) {
      const dial = q.startsWith("+") ? q : "+" + q;
      return countries.filter((c) => c.dial.startsWith(dial));
    }
    return countries.filter((c) => c.terms.some((term) => term.includes(q)))
      .sort((a, b) => Number(b.terms.includes(q)) - Number(a.terms.includes(q)));
  }, [countryQuery, countries]);

  function selectTrack(trackId: string) {
    if (activeTrack !== trackId) {
      setActiveTrack(trackId);
      setCourse(HELP_ME_CHOOSE);
    }
  }

  function handleCoursePick(nextCourse: string) {
    setCourse(nextCourse);
    const owner = programs.find((p) => p.courses.some((c) => c.title === nextCourse));
    setActiveTrack(owner?.id ?? "");
    setOpenMenu(null);
    courseTriggerRef.current?.focus({ preventScroll: true });
    if (fieldErrors.course) setFieldErrors((prev) => ({ ...prev, course: "" }));
  }

  function validateStep1(): boolean {
    const errs: Record<string, string> = {};
    const ageNum = Number(studentAge);
    if (!Number.isInteger(ageNum) || ageNum < 3 || ageNum > 100) {
      errs.studentAge = "Enter an age between 3 and 100.";
    }
    if (!studentGender) errs.studentGender = "Choose the student’s gender.";
    if (!tutorGender) errs.tutorGender = "Choose a tutor preference.";
    if (!course) errs.course = "Please choose a course.";
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError(null);
      return false;
    }
    setError(null);
    return true;
  }

  function changeAge(value: string) {
    setStudentAge(value);
    setFieldErrors((prev) => ({ ...prev, studentAge: "" }));
  }

  function goToStep2() {
    setOpenMenu(null);
    if (validateStep1()) setStep(2);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (step === 1) {
      goToStep2();
      return;
    }

    const errs: Record<string, string> = {};
    if (firstName.trim().length < 2) errs.firstName = "Enter your first name.";
    if (lastName.trim().length < 2) errs.lastName = "Enter your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errs.email = "Enter a valid email address.";
    }
    if (!currentCountry) errs.countryDialCode = "Choose a country.";
    if (!validateStep1() || !tutorGender) {
      setStep(1);
      return;
    }
    const rules = phoneRules ?? await import("./lib/trial-phone").catch(() => null);
    if (!rules) {
      setError("Could not load phone validation. Please try again.");
      return;
    }
    const phone = rules.checkTrialPhone(whatsapp, countryCode);
    if (!phone.valid) errs.whatsapp = phone.error;
    if (!phone.valid || Object.keys(errs).length > 0 || !currentCountry) {
      setFieldErrors(errs);
      setError("Please review the highlighted fields before confirming.");
      return;
    }

    setSubmitting(true);
    setHandoff(null);
    setError(null);
    setFieldErrors({});
    setOpenMenu(null);

    const message = [
      "Assalamu Alaikum! I would like to request two free 30-minute lessons with The Sheikh Academy.",
      "Name: " + firstName.trim() + " " + lastName.trim(),
      "Course: " + course,
      "Preferred tutor: " + tutorGender,
      "Age: " + studentAge,
      bookingPlanLabel(plan, duration) && "Preferred plan: " + bookingPlanLabel(plan, duration),
      note.trim() && "Notes: " + note.trim(),
    ].filter(Boolean).join("\n");

    try {
      const response = await fetch("/api/trial-requests/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          studentGender,
          tutorGender,
          email: email.trim(),
          countryCode,
          countryDialCode: currentCountry.dial,
          whatsapp: phone.national,
          studentAge: Number(studentAge),
          course,
          note: [bookingPlanLabel(plan, duration) && "Preferred plan: " + bookingPlanLabel(plan, duration), note.trim()].filter(Boolean).join("\n").slice(0, 600),
          website,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setError(data.error || "Could not submit your request. Please try again.");
        if (response.status >= 500) setHandoff(message);
        setSubmitting(false);
        return;
      }

      setSubmitted({
        reference: data.reference,
        firstName: firstName.trim(),
        course,
        tutorGender,
        email: email.trim(),
        emailDelivery: data.emailDelivery || "saved",
      });
    } catch {
      setError("Your request could not be confirmed online. You can contact the academy directly below.");
      setHandoff(message);
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSubmitted(null);
    setHandoff(null);
    setActiveTrack("");
    setCourse(HELP_ME_CHOOSE);
    setStudentAge("");
    setStudentGender("");
    setTutorGender("");
    setCountryCode(DEFAULT_COUNTRY);
    setStep(1);
    setFirstName("");
    setLastName("");
    setEmail("");
    setWhatsapp("");
    setNote("");
    setPlan("");
    setDuration(30);
    setError(null);
    setFieldErrors({});
    setOpenMenu(null);
  }

  if (submitted) {
    const waText = encodeURIComponent(
      `Assalamu Alaikum! I just booked my 2 free trial lessons (Ref: ${submitted.reference}). Name: ${submitted.firstName}, Course: ${submitted.course}, Preferred Tutor: ${submitted.tutorGender}.`,
    );
    return (
      <div id="trial" className="concierge-card concierge-done" role="status" aria-live="polite">
        <div className="concierge-done-icon" aria-hidden="true">
          <CheckCircle2 size={30} strokeWidth={1.7} />
        </div>
        <div className="concierge-eyebrow">
          <AcademyStarSvg />
          <span>Trial Pass Reserved</span>
        </div>
        <h3>Thank you, {submitted.firstName}!</h3>
        <p className="concierge-done-copy">
          Your free trial request has been recorded. Our academy team will contact you within{" "}
          <strong>24 hours</strong> via WhatsApp or email to confirm your schedule.
        </p>

        <div className="concierge-ticket">
          <div>
            <span>Booking Reference</span>
            <strong>{submitted.reference}</strong>
          </div>
          <div>
            <span>Selected Course</span>
            <strong>{submitted.course}</strong>
          </div>
          <div>
            <span>Tutor Preference</span>
            <strong>{submitted.tutorGender} Tutor</strong>
          </div>
          <div>
            <span>Confirmation Email</span>
            <strong>{submitted.email}</strong>
          </div>
        </div>

        <div className="concierge-done-actions">
          <a
            className="control pf-control gold w-full"
            href={`${contact.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp Now <ArrowUpRight size={18} />
          </a>
          <button type="button" className="concierge-ghost" onClick={resetForm}>
            Book for another student
          </button>
        </div>
      </div>
    );
  }

  const courseGroups = activeTrack
    ? programs.filter((group) => group.id === activeTrack)
    : programs;
  const coursePicker = (
    <div
      className="custom-select course-picker"
      data-dropdown="course"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu((value) => value === "course" ? null : value);
      }}
    >
      <button
        type="button"
        id="trial-course-trigger"
        ref={courseTriggerRef}
        className={openMenu === "course" ? "custom-trigger is-open" : "custom-trigger"}
        aria-labelledby="trial-course-label trial-course-value"
        aria-haspopup="listbox"
        aria-expanded={openMenu === "course"}
        aria-controls={openMenu === "course" ? "trial-course-menu" : undefined}
        aria-invalid={!!fieldErrors.course}
        aria-describedby={fieldErrors.course ? "trial-course-error" : undefined}
        onClick={() => setOpenMenu(openMenu === "course" ? null : "course")}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpenMenu("course");
          }
        }}
      >
        <span id="trial-course-value" className={course ? "course-value truncate" : "course-value truncate is-placeholder"}>{course || HELP_ME_CHOOSE}</span>
        <ChevronDown size={16} className="custom-caret" aria-hidden="true" />
      </button>
      {openMenu === "course" && (
        <div
          id="trial-course-menu"
          ref={courseMenuRef}
          className="custom-menu course-menu"
          role="listbox"
          aria-label="Choose Course"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              setOpenMenu(null);
              courseTriggerRef.current?.focus({ preventScroll: true });
              return;
            }
            if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'));
            const index = options.indexOf(document.activeElement as HTMLButtonElement);
            const next = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1
              : event.key === "ArrowDown" ? Math.min(index + 1, options.length - 1) : Math.max(index - 1, 0);
            options[next]?.focus({ preventScroll: true });
            options[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
          }}
        >
          <button type="button" role="option" aria-selected={course === HELP_ME_CHOOSE} tabIndex={-1}
            className={course === HELP_ME_CHOOSE ? "custom-option is-selected" : "custom-option"}
            onClick={() => handleCoursePick(HELP_ME_CHOOSE)}>
            <span>{HELP_ME_CHOOSE}</span>{course === HELP_ME_CHOOSE && <Check size={15} aria-hidden="true" />}
          </button>
          {courseGroups.map((group) => (
            <div key={group.id} className="custom-menu-group" role="group" aria-label={group.title}>
              <div className="custom-menu-heading" aria-hidden="true">{group.title}</div>
              {group.courses.map((c) => {
                const selected = c.title === course;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    tabIndex={-1}
                    className={selected ? "custom-option is-selected" : "custom-option"}
                    onClick={() => handleCoursePick(c.title)}
                  >
                    <span>{c.title}</span>
                    {selected && <Check size={15} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  function showStep(next: 1 | 2) {
    setOpenMenu(null);
    setError(null);
    setFieldErrors({});
    setStep(next);
  }

  return (
    <div id="trial" ref={cardRef} className="concierge-card" data-reveal-self="right">
      <div className="concierge-head">
        <div>
          <h3>Book Your Free Trial</h3>
          <p className="trial-promise"><Gift size={16} aria-hidden="true" />2 free classes · 30 minutes each · No card required</p>
        </div>
        <div className="concierge-tabs" role="group" aria-label="Booking steps">
          {([1, 2] as const).map((n) => (
            <button key={n} type="button" aria-current={step === n ? "step" : undefined}
              disabled={submitting} onClick={() => showStep(n)}>
              <span>{n}</span>{n === 1 ? "Profile" : "Contact"}
            </button>
          ))}
        </div>
      </div>

      <form className="concierge-form" onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="concierge-trap"
        />

        {step === 1 ? (
          <div className="concierge-step trial-profile">
            <div className="concierge-group">
              <span className="concierge-field-label">What would you like to study?</span>
              <div className="track-pills" role="group" aria-label="Course category">
                {programs.map((p) => {
                  const Icon = p.id === "arabic" ? Languages : p.id === "islam" ? Landmark : BookOpen;
                  return (
                    <button key={p.id} type="button" aria-pressed={activeTrack === p.id}
                      onClick={() => selectTrack(p.id)}>
                      <Icon size={20} aria-hidden="true" />
                      {p.title.replace(" Studies", "").replace(" Language", "")}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="trial-course-row">
              <div className="concierge-group">
                <span id="trial-course-label" className="concierge-field-label">Course</span>
                {coursePicker}
                {fieldErrors.course && <span id="trial-course-error" className="field-err" role="alert">{fieldErrors.course}</span>}
              </div>
              <div className="concierge-group">
                <label htmlFor="trial-age" className="concierge-field-label">Student Age</label>
                <div className="age-stepper">
                  <button type="button" aria-label="Decrease age" disabled={Number(studentAge) <= 3}
                    onClick={() => changeAge(String(Math.min(100, Math.ceil(Number(studentAge)) - 1)))}>
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <input id="trial-age" type="number" inputMode="numeric" min={3} max={100}
                    placeholder="Age" required value={studentAge}
                    aria-invalid={!!fieldErrors.studentAge}
                    onChange={(e) => changeAge(e.target.value)}
                  />
                  <button type="button" aria-label="Increase age" disabled={Number(studentAge) >= 100}
                    onClick={() => changeAge(String(Math.max(3, Math.floor(Number(studentAge)) + 1)))}>
                    <Plus size={16} aria-hidden="true" />
                  </button>
                </div>
                {fieldErrors.studentAge && <span className="field-err">{fieldErrors.studentAge}</span>}
              </div>
            </div>

            {readBookingSelection && (
              <div className="concierge-group booking-plan-choice">
                <label htmlFor="booking-plan" className="concierge-field-label">Preferred plan (optional)</label>
                <div className="booking-plan-row">
                  <select id="booking-plan" value={plan} onChange={e => setPlan(e.target.value)}>
                    <option value="">Decide after the trial</option>
                    {pricingPlans.map(p => <option key={p.id} value={p.id}>{p.name} · {p.classesPerWeek} / week</option>)}
                  </select>
                  <select aria-label="Class duration" value={duration} onChange={e => setDuration(Number(e.target.value) as PricingDuration)}>
                    {[30, 45, 60].map(n => <option key={n} value={n}>{n} min</option>)}
                  </select>
                </div>
                {plan && <span className="booking-plan-summary" role="status">{bookingPlanLabel(plan, duration)}</span>}
              </div>
            )}

            {([
              ["studentGender", "Student Gender", studentGender, setStudentGender],
              ["tutorGender", "Preferred Tutor", tutorGender, setTutorGender],
            ] as const).map(([name, legend, value, choose]) => (
              <fieldset className="trial-choice" key={name}>
                <legend className="concierge-field-label">{legend}</legend>
                <div className="seg-toggle">
                  {(["Male", "Female"] as const).map((g) => (
                    <label key={g}>
                      <input type="radio" name={name} value={g} checked={value === g} required
                        onChange={() => {
                          choose(g);
                          setFieldErrors((prev) => ({ ...prev, [name]: "" }));
                        }}
                      />
                      <span aria-hidden="true">{value === g && <Check size={13} />}</span>
                      {g}
                    </label>
                  ))}
                </div>
                {fieldErrors[name] && <span className="field-err">{fieldErrors[name]}</span>}
              </fieldset>
            ))}

            <button type="submit" className="control pf-control gold concierge-cta w-full">
              Continue to Contact Details <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div className="concierge-step">
            <div className="concierge-duo">
              <label className="concierge-field">
                <span>First Name</span>
                <input
                  type="text"
                  autoComplete="given-name"
                  placeholder="First name"
                  value={firstName}
                  maxLength={60}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (fieldErrors.firstName) setFieldErrors((p) => ({ ...p, firstName: "" }));
                  }}
                  className={fieldErrors.firstName ? "has-err" : ""}
                  required
                />
                {fieldErrors.firstName && (
                  <span className="field-err">{fieldErrors.firstName}</span>
                )}
              </label>

              <label className="concierge-field">
                <span>Last Name</span>
                <input
                  type="text"
                  autoComplete="family-name"
                  placeholder="Last name"
                  value={lastName}
                  maxLength={60}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (fieldErrors.lastName) setFieldErrors((p) => ({ ...p, lastName: "" }));
                  }}
                  className={fieldErrors.lastName ? "has-err" : ""}
                  required
                />
                {fieldErrors.lastName && <span className="field-err">{fieldErrors.lastName}</span>}
              </label>
            </div>

            <label className="concierge-field">
              <span>Email Address</span>
              <div className="input-icon-wrap">
                <Mail size={16} aria-hidden="true" />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  maxLength={120}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
                  }}
                  className={fieldErrors.email ? "has-err" : ""}
                  required
                />
              </div>
              {fieldErrors.email && <span className="field-err">{fieldErrors.email}</span>}
            </label>

            <div className="concierge-duo concierge-phone-grid">
              <div className="concierge-group">
                <span className="concierge-field-label">Country</span>
                {/* Custom searchable glass country dropdown opening cleanly upward */}
                <div className="custom-select" data-dropdown="country">
                  <button
                    type="button"
                    className={
                      openMenu === "country" ? "custom-trigger is-open" : "custom-trigger"
                    }
                    aria-haspopup="listbox"
                    aria-expanded={openMenu === "country"}
                    aria-label="Country and dial code"
                    onClick={() => {
                      setCountryQuery("");
                      setOpenMenu(openMenu === "country" ? null : "country");
                    }}
                  >
                    {currentCountry && <CountryFlag code={currentCountry.code} />}
                    <span className="country-name truncate" title={currentCountry?.name}>{currentCountry?.code === "US" ? "USA" : currentCountry?.name ?? "Select country"}</span>
                    <span className="option-dial">{currentCountry?.dial}</span>
                    <ChevronDown size={16} className="custom-caret" aria-hidden="true" />
                  </button>
                  {openMenu === "country" && (
                    <div
                      className="custom-menu is-up country-menu"
                      role="listbox"
                      aria-label="Choose Country"
                    >
                      <div className="custom-search">
                        <Search size={14} aria-hidden="true" />
                        <input
                          type="text"
                          aria-label="Search country or calling code"
                          placeholder="Country or +code…"
                          dir="auto"
                          value={countryQuery}
                          onChange={(e) => setCountryQuery(e.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === "ArrowDown") {
                              event.preventDefault();
                              event.currentTarget.closest(".custom-menu")?.querySelector<HTMLElement>(".custom-option")?.focus();
                            }
                          }}
                          autoFocus
                        />
                      </div>
                      <div className="custom-menu-scroll">
                        {filteredCountries.length === 0 ? (
                          <div className="custom-empty">No matching country</div>
                        ) : (
                          filteredCountries.map((c) => {
                            const selected = c.code === countryCode;
                            return (
                              <button
                                key={c.code}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                className={
                                  selected ? "custom-option is-selected" : "custom-option"
                                }
                                onClick={() => {
                                  setCountryCode(c.code);
                                  const phone = whatsapp && phoneRules?.checkTrialPhone(whatsapp, c.code);
                                  if (phone && phone.valid) setWhatsapp(phone.national);
                                  setFieldErrors((prev) => ({
                                    ...prev, countryDialCode: "",
                                    whatsapp: phone && !phone.valid ? phone.error : "",
                                  }));
                                  setOpenMenu(null);
                                }}
                              >
                                <CountryFlag code={c.code} />
                                <span className="country-name">{c.name}</span>
                                <span className="option-dial">
                                  {c.dial}
                                  {selected && <Check size={14} aria-hidden="true" />}
                                </span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
                {fieldErrors.countryDialCode && <span className="field-err">{fieldErrors.countryDialCode}</span>}
              </div>

              <label className="concierge-field">
                <span>WhatsApp Number</span>
                <div className="phone-input-wrap">
                  <span className="dial-pill" aria-hidden="true">
                    {currentCountry?.dial ?? "+"}
                  </span>
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="Phone number"
                    value={whatsapp}
                    dir="ltr"
                    aria-invalid={!!fieldErrors.whatsapp}
                    aria-describedby={fieldErrors.whatsapp ? "trial-phone-error" : undefined}
                    onChange={(e) => editPhone(e.target.value)}
                    onBlur={(e) => {
                      // Avoid shifting a button between pointer-down and click.
                      if (e.relatedTarget instanceof HTMLButtonElement) return;
                      editPhone(e.target.value, true);
                    }}
                    className={fieldErrors.whatsapp ? "has-err" : ""}
                    required
                  />
                </div>
                {fieldErrors.whatsapp && <span id="trial-phone-error" role="alert" className="field-err">{fieldErrors.whatsapp}</span>}
              </label>
            </div>

            <div className="concierge-group">
              <div className="concierge-label-row">
                <label
                  htmlFor="trial-notes"
                  className="concierge-field-label inline-flex items-center gap-1.5"
                >
                  <MessageSquare size={14} aria-hidden="true" />
                  Additional Notes (Optional)
                </label>
              </div>
              <textarea
                id="trial-notes"
                rows={2}
                maxLength={600}
                placeholder="Preferred days, times, or student's current level..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            {error && (
              <div className="concierge-alert" role="alert">
                {error}
                {handoff && <div className="booking-handoff">
                  <p>Your form details are still here. You can share the completed request with the academy using one of these options.</p>
                  <a className="text-link" href={contact.whatsapp + "?text=" + encodeURIComponent(handoff)} target="_blank" rel="noopener noreferrer">Continue on WhatsApp <ArrowUpRight size={16}/></a>
                  <a className="text-link" href={"mailto:" + contact.email + "?subject=Free%20trial%20request&body=" + encodeURIComponent(handoff)}>Send by email <ArrowUpRight size={16}/></a>
                </div>}
              </div>
            )}

            <div className="concierge-submit-row">
              <button
                type="button"
                className="concierge-back"
                disabled={submitting}
                onClick={() => showStep(1)}
              >
                <ArrowLeft size={17} /> Back
              </button>
              <button
                type="submit"
                className="control pf-control gold concierge-cta flex-1"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Sending Request…
                  </>
                ) : (
                  <>
                    Confirm 2 Free Classes <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>

            <div className="concierge-footnote">
              <Clock size={14} aria-hidden="true" />
              <span>Replies within 24 hours · No payment card required</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
