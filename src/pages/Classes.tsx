import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Palette,
  PencilLine,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import { useAuth } from "../context/authContext";

const classOptions = [
  {
    classType: "Saturday & Sunday – ₹499/class",
    name: "Weekend Portrait Class",
    schedule: "Saturday & Sunday",
    price: "₹499",
    description:
      "A flexible weekend option for building portrait drawing skills step by step.",
  },
  {
    classType: "Regular Class – ₹799/class",
    name: "Regular Portrait Class",
    schedule: "Regular classes",
    price: "₹799",
    description:
      "A focused class option for consistent practice and guided improvement.",
  },
] as const;

const INITIAL_VISIBLE_ITEMS = 10;
const ARE_CLASSES_OPEN_FOR_ENROLLMENT = false;

type ClassType = (typeof classOptions)[number]["classType"];

interface QuickEnrollmentForm {
  name: string | null;
  email: string | null;
  whatsappNumber: string;
  classType: ClassType | "";
}

const learningTopics = [
  "Drawing fundamentals and sketching",
  "Face proportions and features",
  "Realistic shading techniques",
  "Portrait drawing and commission work",
];

export default function Classes() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { user } = useAuth();
  const isDark = theme === "dark";
  const [showAllClasses, setShowAllClasses] = useState(false);
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [quickForm, setQuickForm] = useState<QuickEnrollmentForm>({
    name: null,
    email: null,
    whatsappNumber: "",
    classType: "",
  });

  const surfaceClass = isDark
    ? "border-white/10 bg-white/[0.04]"
    : "border-gray-200 bg-white";
  const mutedTextClass = isDark ? "text-gray-400" : "text-gray-600";
  const visibleClassOptions = showAllClasses
    ? classOptions
    : classOptions.slice(0, INITIAL_VISIBLE_ITEMS);
  const visibleLearningTopics = showAllTopics
    ? learningTopics
    : learningTopics.slice(0, INITIAL_VISIBLE_ITEMS);
  const fieldClass = `mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-orange-500/20 ${
    isDark
      ? "border-white/10 bg-neutral-900 text-white placeholder:text-gray-500 focus:border-orange-400"
      : "border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:border-orange-500"
  }`;

  const handleQuickFormChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setQuickForm((current) => ({ ...current, [name]: value }));
  };

  const handleQuickFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ARE_CLASSES_OPEN_FOR_ENROLLMENT) return;

    navigate("/portrait-art-classes", {
      state: {
        classType: quickForm.classType,
        prefill: {
          name: quickForm.name ?? user?.name ?? "",
          email: quickForm.email ?? user?.email ?? "",
          whatsappNumber: quickForm.whatsappNumber,
        },
      },
    });
  };

  return (
    <main
      className={`min-h-screen pt-14 transition-colors ${
        isDark ? "bg-neutral-950 text-white" : "bg-stone-50 text-gray-900"
      }`}
    >
      <section className="relative isolate overflow-hidden px-4 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              <Sparkles size={15} />
              Learn with an artist
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Make your next
              <span className="block text-orange-500">stroke count.</span>
            </h1>
            <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${mutedTextClass}`}>
              Build confidence in drawing and portrait art through guided
              practice, from foundational sketching to realistic shading.
            </p>
            <button
              type="button"
              disabled={!ARE_CLASSES_OPEN_FOR_ENROLLMENT}
              onClick={() => navigate("/portrait-art-classes")}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {ARE_CLASSES_OPEN_FOR_ENROLLMENT
                ? "Explore enrollment"
                : "Classes coming soon"}
              <ArrowRight size={18} />
            </button>
          </div>

          <div className={`rounded-3xl border p-6 shadow-xl sm:p-8 ${surfaceClass}`}>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
              <Palette size={25} />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              Portrait art classes
            </p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              Learn at your level.
            </h2>
            <p className={`mt-3 leading-7 ${mutedTextClass}`}>
              Whether you are starting from scratch or refining your technique,
              choose the schedule that works for you.
            </p>
            <div className={`mt-6 flex items-center gap-3 border-t pt-5 ${isDark ? "border-white/10" : "border-gray-200"}`}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10 text-orange-500">
                <PencilLine size={19} />
              </div>
              <div>
                <p className="font-semibold">Beginner to Advanced</p>
                <p className={`text-sm ${mutedTextClass}`}>
                  Choose your current drawing level when enrolling
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`px-4 py-8 sm:px-8 sm:py-20 lg:px-12 ${isDark ? "bg-black/30" : "bg-white"}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              Choose your schedule
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Find a class that fits
            </h2>
            <p className={`mt-3 leading-7 ${mutedTextClass}`}>
              {ARE_CLASSES_OPEN_FOR_ENROLLMENT
                ? "Both options cover portrait drawing. Select your preferred class during enrollment."
                : "Classes are coming soon. Browse the available schedules and check back when enrollment opens."}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visibleClassOptions.map((option, index) => (
              <article
                key={option.name}
                className={`rounded-3xl border p-6 transition hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-xl sm:p-8 ${
                  index === 0
                    ? `${surfaceClass} shadow-orange-500/5`
                    : isDark
                      ? "border-orange-500/30 bg-orange-500/[0.06]"
                      : "border-orange-200 bg-orange-50/60"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-orange-500">
                      <CalendarDays size={17} />
                      {option.schedule}
                    </div>
                    <h3 className="mt-4 text-xl font-bold sm:text-2xl">
                      {option.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-orange-500">
                      {option.price}
                    </p>
                    <p className={`text-xs ${mutedTextClass}`}>per class</p>
                  </div>
                </div>
                <p className={`mt-4 max-w-xl leading-7 ${mutedTextClass}`}>
                  {option.description}
                </p>
                <div className={`mt-6 flex items-center gap-2 border-t pt-5 text-sm ${isDark ? "border-white/10" : "border-gray-200"}`}>
                  <Clock3 size={17} className="text-orange-500" />
                  Live online sessions
                </div>
                <button
                  type="button"
                  disabled={!ARE_CLASSES_OPEN_FOR_ENROLLMENT}
                  onClick={() =>
                    navigate("/portrait-art-classes", {
                      state: { classType: option.classType },
                    })
                  }
                  className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 font-semibold transition ${
                    !ARE_CLASSES_OPEN_FOR_ENROLLMENT
                      ? "cursor-not-allowed border-gray-400/40 opacity-50"
                      : index === 0
                      ? isDark
                        ? "border-white/15 hover:border-orange-500 hover:bg-orange-500/10"
                        : "border-gray-300 hover:border-orange-500 hover:bg-orange-50"
                      : "border-orange-500 bg-orange-500 text-white hover:bg-orange-600"
                  }`}
                >
                  {ARE_CLASSES_OPEN_FOR_ENROLLMENT
                    ? "Enroll in this class"
                    : "Enrollment opening soon"}
                  <ArrowRight size={17} />
                </button>
              </article>
            ))}
          </div>
          {classOptions.length > INITIAL_VISIBLE_ITEMS && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllClasses((showAll) => !showAll)}
                aria-expanded={showAllClasses}
                className={`rounded-full border px-6 py-2.5 text-sm font-bold transition hover:border-orange-500 hover:bg-orange-500 hover:text-white ${
                  isDark
                    ? "border-white/15 text-white"
                    : "border-gray-300 text-gray-800"
                }`}
              >
                {showAllClasses ? "Show fewer classes" : "View more classes"}
              </button>
            </div>
          )}
        </div>
      </section>

      <section
        id="quick-enrollment"
        className={`px-4 py-10 sm:px-8 sm:py-20 lg:px-12 ${
          isDark ? "bg-black/30" : "bg-stone-100/70"
        }`}
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              Quick enrollment
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Start with the essentials.
            </h2>
            <p className={`mt-4 max-w-lg leading-7 ${mutedTextClass}`}>
              Enter your contact details and choose a schedule. You’ll continue
              to the full enrollment form to add your drawing level, learning
              goals, and payment details.
            </p>
          </div>

          <form
            onSubmit={handleQuickFormSubmit}
            className={`rounded-3xl border p-5 shadow-xl sm:p-8 ${surfaceClass}`}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Full name
                <input
                  required
                  disabled={!ARE_CLASSES_OPEN_FOR_ENROLLMENT}
                  autoComplete="name"
                  name="name"
                  value={quickForm.name ?? user?.name ?? ""}
                  onChange={handleQuickFormChange}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </label>
              <label className="text-sm font-semibold">
                Email address
                <input
                  required
                  disabled={!ARE_CLASSES_OPEN_FOR_ENROLLMENT}
                  type="email"
                  autoComplete="email"
                  name="email"
                  value={quickForm.email ?? user?.email ?? ""}
                  onChange={handleQuickFormChange}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </label>
              <label className="text-sm font-semibold">
                WhatsApp number
                <input
                  required
                  disabled={!ARE_CLASSES_OPEN_FOR_ENROLLMENT}
                  type="tel"
                  autoComplete="tel"
                  name="whatsappNumber"
                  value={quickForm.whatsappNumber}
                  onChange={handleQuickFormChange}
                  placeholder="Your phone number"
                  className={fieldClass}
                />
              </label>
              <label className="text-sm font-semibold">
                Choose a class
                <select
                  required
                  disabled={!ARE_CLASSES_OPEN_FOR_ENROLLMENT}
                  name="classType"
                  value={quickForm.classType}
                  onChange={handleQuickFormChange}
                  className={fieldClass}
                >
                  <option value="" disabled>
                    Select a schedule
                  </option>
                  {classOptions.map((option) => (
                    <option
                      key={option.classType}
                      value={option.classType}
                      className="text-gray-900"
                    >
                      {option.schedule} · {option.price}/class
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button
              type="submit"
              disabled={!ARE_CLASSES_OPEN_FOR_ENROLLMENT}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {ARE_CLASSES_OPEN_FOR_ENROLLMENT
                ? "Continue to full enrollment"
                : "Classes coming soon"}
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              What you’ll practice
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              A stronger foundation for every sketch.
            </h2>
            <p className={`mt-4 max-w-xl leading-7 ${mutedTextClass}`}>
              Pick the skills you want to focus on in the enrollment form, then
              get started with a class suited to your experience.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {visibleLearningTopics.map((topic) => (
              <li
                key={topic}
                className={`flex items-start gap-3 rounded-2xl border p-4 ${surfaceClass}`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-orange-500">
                  <Check size={15} />
                </span>
                <span className="text-sm font-medium leading-6">{topic}</span>
              </li>
            ))}
          </ul>
        </div>
        {learningTopics.length > INITIAL_VISIBLE_ITEMS && (
          <div className="mx-auto mt-6 flex max-w-7xl justify-center">
            <button
              type="button"
              onClick={() => setShowAllTopics((showAll) => !showAll)}
              aria-expanded={showAllTopics}
              className={`rounded-full border px-6 py-2.5 text-sm font-bold transition hover:border-orange-500 hover:bg-orange-500 hover:text-white ${
                isDark
                  ? "border-white/15 text-white"
                  : "border-gray-300 text-gray-800"
              }`}
            >
              {showAllTopics ? "Show fewer topics" : "View more topics"}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
