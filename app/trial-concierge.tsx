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
  type ContactInfo,
  type ProgramGroup,
} from "./content";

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

const POPULAR_TIMEZONES: readonly { id: string; label: string }[] = [
  { id: "America/New_York", label: "New York (Eastern)" },
  { id: "America/Chicago", label: "Chicago (Central)" },
  { id: "America/Los_Angeles", label: "Los Angeles (Pacific)" },
  { id: "America/Toronto", label: "Toronto" },
  { id: "Europe/London", label: "London (UK)" },
  { id: "Europe/Paris", label: "Paris / Berlin (CET)" },
  { id: "Africa/Cairo", label: "Cairo" },
  { id: "Asia/Riyadh", label: "Riyadh / Makkah" },
  { id: "Asia/Dubai", label: "Dubai / Abu Dhabi" },
  { id: "Asia/Karachi", label: "Karachi" },
  { id: "Asia/Kuala_Lumpur", label: "Kuala Lumpur" },
  { id: "Australia/Sydney", label: "Sydney" },
  { id: "Pacific/Auckland", label: "Auckland" },
];

type Gender = "Male" | "Female";
type OpenMenu = null | "country" | "timezone";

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

/** Custom meridian-clock SVG for the detected / selectable time zone badge */
function TimeZoneSvg() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 2.75c2.6 2.5 3.9 5.6 3.9 9.25s-1.3 6.75-3.9 9.25" opacity=".48" />
      <path d="M3.4 9.5h17.2" opacity=".42" />
      <path d="M12 7.25V12l3 1.85" strokeWidth="2" />
    </svg>
  );
}

function formatTimeZoneShort(tz: string): string {
  if (!tz) return "Select time zone";
  const city = tz.split("/").pop()?.replaceAll("_", " ") || tz;
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "shortOffset",
    }).formatToParts(new Date());
    const offset = parts.find((p) => p.type === "timeZoneName")?.value;
    if (offset) return `${city} · ${offset.replace("GMT", "UTC")}`;
  } catch {
    // Fallback to clean city name
  }
  return city;
}

export default function TrialConcierge({
  programs = defaultPrograms,
  contact = defaultContact,
  dialCodes,
}: {
  programs?: readonly ProgramGroup[];
  contact?: ContactInfo;
  dialCodes: readonly (readonly [string, string])[];
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [activeTrack, setActiveTrack] = useState("");
  const [course, setCourse] = useState("");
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
  const [timezone, setTimezone] = useState("");
  const [detectedTz, setDetectedTz] = useState("");

  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [countryQuery, setCountryQuery] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);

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
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        setDetectedTz(tz);
      }
    } catch {
      // Ignore environments without Intl timezone support
    }
  }, []);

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

  const timezoneList = useMemo(() => {
    if (!detectedTz) return POPULAR_TIMEZONES;
    return [
      { id: detectedTz, label: formatTimeZoneShort(detectedTz) + " (Local)" },
      ...POPULAR_TIMEZONES.filter((t) => t.id !== detectedTz),
    ];
  }, [detectedTz]);

  function selectTrack(trackId: string) {
    if (activeTrack !== trackId) {
      setActiveTrack(trackId);
      setCourse("");
    }
  }

  function handleCoursePick(nextCourse: string) {
    setCourse(nextCourse);
    const owner = programs.find((p) => p.courses.some((c) => c.title === nextCourse));
    if (owner) setActiveTrack(owner.id);
    setOpenMenu(null);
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
    setError(null);
    setFieldErrors({});
    setOpenMenu(null);

    try {
      const response = await fetch("/api/trial-requests", {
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
          note: note.trim(),
          timezone,
          website,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setError(data.error || "Could not submit your request. Please try again.");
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
      setError("Network error while sending your request. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSubmitted(null);
    setActiveTrack("");
    setCourse("");
    setStudentAge("");
    setStudentGender("");
    setTutorGender("");
    setCountryCode(DEFAULT_COUNTRY);
    setTimezone("");
    setStep(1);
    setFirstName("");
    setLastName("");
    setEmail("");
    setWhatsapp("");
    setNote("");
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
    <div className="course-picker">
      <select
        aria-label="Choose Course"
        aria-invalid={!!fieldErrors.course}
        value={course}
        onChange={(event) => handleCoursePick(event.target.value)}
        required
      >
        <option value="" disabled>Select a course</option>
        {courseGroups.map((group) => (
          <optgroup key={group.id} label={group.title}>
            {group.courses.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
          </optgroup>
        ))}
      </select>
      <ChevronDown size={17} aria-hidden="true" />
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
          <p className="trial-promise"><Gift size={16} aria-hidden="true" />2 free classes · 30 minutes each</p>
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
                <span className="concierge-field-label">Course</span>
                {coursePicker}
                {fieldErrors.course && <span className="field-err">{fieldErrors.course}</span>}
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
                    <span className="country-name truncate">{currentCountry?.name ?? "Select country"}</span>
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
                    placeholder="WhatsApp number"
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
                {/* Interactive custom Time Zone selector (auto-detected + editable) */}
                <div className="custom-select is-tz" data-dropdown="timezone">
                  <button
                    type="button"
                    className={openMenu === "timezone" ? "tz-trigger is-open" : "tz-trigger"}
                    aria-haspopup="listbox"
                    aria-expanded={openMenu === "timezone"}
                    title="Choose your time zone"
                    onClick={() => setOpenMenu(openMenu === "timezone" ? null : "timezone")}
                  >
                    <TimeZoneSvg />
                    <span>{formatTimeZoneShort(timezone)}</span>
                    <ChevronDown size={13} className="tz-caret" aria-hidden="true" />
                  </button>
                  {openMenu === "timezone" && (
                    <div
                      className="custom-menu is-up is-right"
                      role="listbox"
                      aria-label="Choose Time Zone"
                    >
                      <div className="custom-menu-heading">
                        Time Zone
                      </div>
                      <div className="custom-menu-scroll">
                        {timezoneList.map((tz) => {
                          const selected = tz.id === timezone;
                          return (
                            <button
                              key={tz.id}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              className={selected ? "custom-option is-selected" : "custom-option"}
                              onClick={() => {
                                setTimezone(tz.id);
                                setOpenMenu(null);
                              }}
                            >
                              <span className="truncate">{tz.label}</span>
                              {selected && <Check size={14} aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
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
