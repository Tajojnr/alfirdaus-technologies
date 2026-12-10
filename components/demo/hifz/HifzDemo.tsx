"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Student = {
  id: number;
  name: string;
  initials: string;
  juz: number;
  page: number;
  logged: number;
  target: number;
  hifzPage: number;
  murajaahPage: number;
  rating: number;
};

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Amina Yusuf",
    initials: "AY",
    juz: 1,
    page: 312,
    logged: 1,
    target: 6,
    hifzPage: 312,
    murajaahPage: 286,
    rating: 3,
  },
  {
    id: 2,
    name: "Ibrahim Musa",
    initials: "IM",
    juz: 2,
    page: 421,
    logged: 2,
    target: 6,
    hifzPage: 421,
    murajaahPage: 388,
    rating: 4,
  },
  {
    id: 3,
    name: "Abdul Kareem Idris",
    initials: "AK",
    juz: 2,
    page: 422,
    logged: 4,
    target: 6,
    hifzPage: 422,
    murajaahPage: 401,
    rating: 4,
  },
  {
    id: 4,
    name: "Maryam Bello",
    initials: "MB",
    juz: 4,
    page: 87,
    logged: 5,
    target: 6,
    hifzPage: 87,
    murajaahPage: 62,
    rating: 5,
  },
  {
    id: 5,
    name: "Abdullah Sani",
    initials: "AS",
    juz: 5,
    page: 101,
    logged: 6,
    target: 6,
    hifzPage: 101,
    murajaahPage: 79,
    rating: 5,
  },
];

function getStatus(student: Student) {
  const ratio = student.logged / student.target;

  if (ratio < 0.5) {
    return {
      label: "Attention",
      color: "#ff3347",
      bg: "bg-red-500/10",
    };
  }

  if (ratio < 0.85) {
    return {
      label: "Watch",
      color: "#ffae00",
      bg: "bg-amber-500/10",
    };
  }

  return {
    label: "On track",
    color: "#00c98d",
    bg: "bg-emerald-500/10",
  };
}

export default function HifzDemo() {
  const [role, setRole] = useState<"teacher" | "admin">("teacher");
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");
  const [attentionFirst, setAttentionFirst] = useState(true);
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(
    null,
  );
  const [logType, setLogType] = useState<"hifz" | "murajaah">("hifz");
  const [pagesToAdd, setPagesToAdd] = useState(6);
  const [rating, setRating] = useState(4);

  const selectedStudent =
    students.find((student) => student.id === selectedStudentId) ?? null;

  const visibleStudents = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    let result = students.filter((student) =>
      student.name.toLowerCase().includes(normalizedSearch),
    );

    if (attentionFirst) {
      result = [...result].sort(
        (a, b) => a.logged / a.target - b.logged / b.target,
      );
    }

    return result;
  }, [students, search, attentionFirst]);

  const onTrackCount = students.filter(
    (student) => student.logged / student.target >= 0.85,
  ).length;

  const attentionCount = students.filter(
    (student) => student.logged / student.target < 0.5,
  ).length;

  const loggedCount = students.filter((student) => student.logged > 0).length;

  function openStudent(student: Student) {
    setSelectedStudentId(student.id);
    setLogType("hifz");
    setPagesToAdd(6);
    setRating(student.rating);
  }

  function closeStudent() {
    setSelectedStudentId(null);
  }

  function saveLog() {
    if (!selectedStudent) return;

    setStudents((current) =>
      current.map((student) => {
        if (student.id !== selectedStudent.id) {
          return student;
        }

        return {
          ...student,
          logged: Math.min(student.target, student.logged + 1),
          page:
            logType === "hifz"
              ? student.page + pagesToAdd
              : student.page,
          hifzPage:
            logType === "hifz"
              ? student.hifzPage + pagesToAdd
              : student.hifzPage,
          murajaahPage:
            logType === "murajaah"
              ? student.murajaahPage + pagesToAdd
              : student.murajaahPage,
          rating,
        };
      }),
    );

    closeStudent();
  }

  function resetDemo() {
    setStudents(initialStudents);
    setSearch("");
    setAttentionFirst(true);
    setSelectedStudentId(null);
  }

  return (
    <div className="min-h-screen bg-[#07101f] text-[#f5f7fb]">
      {/* Demo toolbar */}
      <div className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#050b15]/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-[1500px] flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-7">
          <div>
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#e8c068]">
              Alfirdaus Hifz
            </p>

            <p className="mt-0.5 text-sm font-medium text-white">
              Interactive demonstration
            </p>
          </div>

          <div className="order-3 flex w-full items-center gap-1 rounded-full border border-white/[0.09] bg-white/[0.035] p-1 md:order-2 md:w-auto">
            <button
              type="button"
              onClick={() => setRole("teacher")}
              className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors md:flex-none ${
                role === "teacher"
                  ? "bg-[#00a876] text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Teacher
            </button>

            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors md:flex-none ${
                role === "admin"
                  ? "bg-[#2457f5] text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Administrator
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetDemo}
              className="rounded-full border border-white/[0.1] px-4 py-2 text-[0.68rem] font-medium text-white/70 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              Reset
            </button>

            <Link
              href="/products/hifz"
              className="rounded-full border border-[#e8c068]/30 px-4 py-2 text-[0.68rem] font-semibold text-[#e8c068] transition-colors hover:bg-[#e8c068]/10"
            >
              Exit demo
            </Link>
          </div>
        </div>

        <div className="border-t border-white/[0.06] bg-[#091426] px-4 py-2 text-center text-[0.6rem] font-medium uppercase tracking-[0.12em] text-white/55">
          Fictional demonstration data · Nothing is saved
        </div>
      </div>

      {role === "teacher" ? (
        <TeacherDashboard
          students={visibleStudents}
          totalStudents={students.length}
          loggedCount={loggedCount}
          onTrackCount={onTrackCount}
          attentionCount={attentionCount}
          search={search}
          setSearch={setSearch}
          attentionFirst={attentionFirst}
          setAttentionFirst={setAttentionFirst}
          openStudent={openStudent}
        />
      ) : (
        <AdminDashboard students={students} />
      )}

      {selectedStudent ? (
        <LogModal
          student={selectedStudent}
          logType={logType}
          setLogType={setLogType}
          pagesToAdd={pagesToAdd}
          setPagesToAdd={setPagesToAdd}
          rating={rating}
          setRating={setRating}
          close={closeStudent}
          save={saveLog}
        />
      ) : null}
    </div>
  );
}

function TeacherDashboard({
  students,
  totalStudents,
  loggedCount,
  onTrackCount,
  attentionCount,
  search,
  setSearch,
  attentionFirst,
  setAttentionFirst,
  openStudent,
}: {
  students: Student[];
  totalStudents: number;
  loggedCount: number;
  onTrackCount: number;
  attentionCount: number;
  search: string;
  setSearch: (value: string) => void;
  attentionFirst: boolean;
  setAttentionFirst: (value: boolean) => void;
  openStudent: (student: Student) => void;
}) {
  return (
    <main className="mx-auto max-w-[1500px] px-4 pb-24 pt-8 md:px-8 md:pt-10">
      {/* Product header */}
      <header className="border-b border-white/[0.08] pb-8">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-start">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-[#0b2530] text-xl font-bold text-emerald-300">
                AF
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-[-0.025em] text-white md:text-2xl">
                  Alfirdaus Demo School
                </h1>

                <p className="mt-1 text-sm font-medium text-[#00d89c]">
                  Good day, Ustadh · Teacher view
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#6bf0ca]">
                Tahfeez 2
              </h2>

              <span className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/55">
                ⚙
              </span>

              <span className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/55">
                🎯 6/wk
              </span>
            </div>

            <p className="mt-3 inline-flex rounded-full border border-purple-500/40 bg-purple-500/15 px-4 py-1.5 text-xs font-medium text-purple-200">
              First Term 2026/2027 — Week 2
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button className="rounded-full bg-[#087f59] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#09996c]">
              Class PDF
            </button>

            <button className="flex size-11 items-center justify-center rounded-full bg-white/[0.07] text-lg text-[#f0c94f]">
              🔑
            </button>

            <button className="flex size-11 items-center justify-center rounded-full bg-white/[0.07] text-white/60">
              ↻
            </button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="mt-7 grid gap-4 md:grid-cols-3">
        <StatCard
          icon="♙"
          value={String(totalStudents)}
          label="Students"
          accent="#3b82f6"
        />

        <StatCard
          icon="↗"
          value={String(onTrackCount)}
          label={`On Track · ${Math.round(
            (onTrackCount / totalStudents) * 100,
          )}%`}
          accent="#00c98d"
        />

        <StatCard
          icon="△"
          value={String(attentionCount)}
          label={`Attention · ${Math.round(
            (attentionCount / totalStudents) * 100,
          )}%`}
          accent="#ff4054"
        />
      </section>

      {/* Weekly completion */}
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0c172b] px-5 py-4">
        <div>
          <p className="text-xs font-medium text-white/45">
            Weekly logging progress
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            {loggedCount}/{totalStudents} students logged
          </p>
        </div>

        <div className="w-36 sm:w-52">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-[#00b981] transition-all duration-500"
              style={{
                width: `${(loggedCount / totalStudents) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Search */}
      <section className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
        <label className="flex min-h-13 items-center gap-3 rounded-2xl border border-white/[0.09] bg-[#0d182c] px-5">
          <span className="text-white/35">⌕</span>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search students..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
        </label>

        <button
          type="button"
          onClick={() => setAttentionFirst(!attentionFirst)}
          className={`min-h-13 rounded-2xl border px-5 text-sm font-semibold transition-colors ${
            attentionFirst
              ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
              : "border-white/[0.09] bg-[#0d182c] text-white/65"
          }`}
        >
          ⚠ Attention first
        </button>
      </section>

      {/* Students */}
      <section className="mt-6 space-y-3">
        {students.length ? (
          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              open={() => openStudent(student)}
            />
          ))
        ) : (
          <div className="rounded-2xl border border-white/[0.08] bg-[#0d182c] p-10 text-center">
            <p className="text-sm text-white/50">
              No students match your search.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

function StatCard({
  icon,
  value,
  label,
  accent,
}: {
  icon: string;
  value: string;
  label: string;
  accent: string;
}) {
  return (
    <article className="rounded-3xl border border-white/[0.09] bg-[#0c172b] p-5 md:p-6">
      <div
        className="flex size-10 items-center justify-center rounded-xl text-lg"
        style={{
          color: accent,
          backgroundColor: `${accent}15`,
        }}
      >
        {icon}
      </div>

      <p className="mt-4 text-3xl font-bold tracking-[-0.04em] text-white">
        {value}
      </p>

      <p className="mt-1 text-sm text-white/50">{label}</p>
    </article>
  );
}

function StudentCard({
  student,
  open,
}: {
  student: Student;
  open: () => void;
}) {
  const status = getStatus(student);
  const percentage = Math.min(100, (student.logged / student.target) * 100);

  return (
    <button
      type="button"
      onClick={open}
      className="group block w-full rounded-3xl border border-white/[0.09] bg-[#0d182c] text-left transition-all hover:border-white/[0.16] hover:bg-[#101d34]"
      style={{
        borderLeftWidth: 4,
        borderLeftColor: status.color,
      }}
    >
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-5">
          <div className="flex min-w-0 items-center gap-4">
            <span
              className="flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{
                backgroundColor: `${status.color}aa`,
              }}
            >
              {student.initials}
            </span>

            <div className="min-w-0">
              <h3 className="truncate text-base font-bold text-white md:text-lg">
                {student.name}
              </h3>

              <p className="mt-1 text-sm text-white/45">
                Juz {student.juz} · Page {student.page}
              </p>
            </div>
          </div>

          <span
            className="rounded-full px-3 py-1 text-[0.62rem] font-bold"
            style={{
              color: status.color,
              backgroundColor: `${status.color}15`,
            }}
          >
            {status.label}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs">
          <span className="text-white/45">Logged this week</span>

          <span className="font-bold" style={{ color: status.color }}>
            {student.logged} / {student.target}
          </span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#1c2a42]">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${percentage}%`,
              backgroundColor: status.color,
            }}
          />
        </div>

        <p className="mt-4 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-white/30 transition-colors group-hover:text-white/50">
          Open student · Log progress →
        </p>
      </div>
    </button>
  );
}

function LogModal({
  student,
  logType,
  setLogType,
  pagesToAdd,
  setPagesToAdd,
  rating,
  setRating,
  close,
  save,
}: {
  student: Student;
  logType: "hifz" | "murajaah";
  setLogType: (value: "hifz" | "murajaah") => void;
  pagesToAdd: number;
  setPagesToAdd: (value: number) => void;
  rating: number;
  setRating: (value: number) => void;
  close: () => void;
  save: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/[0.1] bg-[#0d182c] shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/[0.08] p-6">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#58dfb6]">
              Log progress
            </p>

            <h2
              id="log-title"
              className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white"
            >
              {student.name}
            </h2>

            <p className="mt-1 text-sm text-white/45">
              Current page {student.page} · Juz {student.juz}
            </p>
          </div>

          <button
            type="button"
            onClick={close}
            className="flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-white/65 hover:bg-white/[0.1] hover:text-white"
            aria-label="Close progress dialog"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Type */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#07101f] p-1.5">
            <button
              type="button"
              onClick={() => setLogType("hifz")}
              className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                logType === "hifz"
                  ? "bg-[#2550ca] text-white"
                  : "text-white/50"
              }`}
            >
              Hifz
            </button>

            <button
              type="button"
              onClick={() => setLogType("murajaah")}
              className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                logType === "murajaah"
                  ? "bg-purple-600 text-white"
                  : "text-white/50"
              }`}
            >
              Murajaah
            </button>
          </div>

          {/* Current records */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#07101f] p-4">
              <p className="text-[0.62rem] uppercase tracking-[0.12em] text-white/35">
                Hifz page
              </p>
              <p className="mt-2 text-xl font-bold text-white">
                {student.hifzPage}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#07101f] p-4">
              <p className="text-[0.62rem] uppercase tracking-[0.12em] text-white/35">
                Murajaah page
              </p>
              <p className="mt-2 text-xl font-bold text-white">
                {student.murajaahPage}
              </p>
            </div>
          </div>

          {/* Pages */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
              Pages completed
            </p>

            <div className="mt-3 grid grid-cols-4 gap-2">
              {[3, 5, 6, 7].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setPagesToAdd(amount)}
                  className={`rounded-xl border px-3 py-3 text-sm font-bold transition-colors ${
                    pagesToAdd === amount
                      ? "border-[#00c98d] bg-[#00c98d] text-[#04140e]"
                      : "border-white/[0.09] bg-white/[0.035] text-white/60"
                  }`}
                >
                  +{amount}
                </button>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
              Quality
            </p>

            <div className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-2xl transition-transform hover:scale-110 ${
                    star <= rating ? "text-[#ffb800]" : "text-white/15"
                  }`}
                  aria-label={`${star} star rating`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="mt-7 rounded-2xl border border-[#00c98d]/20 bg-[#00c98d]/[0.06] p-4">
            <p className="text-xs font-semibold text-[#6bf0ca]">
              Demo preview
            </p>

            <p className="mt-2 text-sm leading-6 text-white/60">
              {logType === "hifz" ? "Hifz" : "Murajaah"} will advance by{" "}
              <strong className="text-white">{pagesToAdd} pages</strong>. Saving
              also records one weekly log for this student.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={close}
              className="min-h-12 rounded-xl border border-white/[0.1] text-sm font-semibold text-white/65 hover:bg-white/[0.04]"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={save}
              className="min-h-12 rounded-xl bg-[#00a876] text-sm font-bold text-white transition-colors hover:bg-[#00bb84]"
            >
              Save demo log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type DemoClass = {
  id: number;
  name: string;
  students: number;
  target: number;
  average: number;
  teacher: string;
};

const demoClasses: DemoClass[] = [
  {
    id: 1,
    name: "Tahfeez 1",
    students: 17,
    target: 6,
    average: 5.2,
    teacher: "Ustadh Ahmad",
  },
  {
    id: 2,
    name: "Huffaz 1",
    students: 36,
    target: 6,
    average: 5.0,
    teacher: "Ustadh Ibrahim",
  },
  {
    id: 3,
    name: "Raudah 1",
    students: 24,
    target: 6,
    average: 4.4,
    teacher: "Ustadhah Maryam",
  },
  {
    id: 4,
    name: "Tahfeez 2",
    students: 21,
    target: 6,
    average: 3.8,
    teacher: "Ustadh Abdullah",
  },
  {
    id: 5,
    name: "Huffaz 2",
    students: 19,
    target: 6,
    average: 3.4,
    teacher: "Ustadh Musa",
  },
  {
    id: 6,
    name: "Raudah 2",
    students: 18,
    target: 6,
    average: 2.9,
    teacher: "Ustadhah Aisha",
  },
];

function AdminDashboard({ students }: { students: Student[] }) {
  const [classSearch, setClassSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState<DemoClass | null>(null);
  const [adminPanel, setAdminPanel] = useState<
    "classes" | "teachers" | "report" | null
  >(null);

  const visibleClasses = useMemo(() => {
    const query = classSearch.trim().toLowerCase();

    return demoClasses
      .filter((item) => item.name.toLowerCase().includes(query))
      .sort((a, b) => b.average - a.average);
  }, [classSearch]);

  const totalStudents = demoClasses.reduce(
    (sum, current) => sum + current.students,
    0,
  );

  const localAtRisk = students.filter(
    (student) => student.logged / student.target < 0.5,
  ).length;

  return (
    <>
      <main className="mx-auto max-w-[1500px] px-4 pb-24 pt-8 md:px-8 md:pt-10">
        {/* Admin header */}
        <header className="border-b border-white/[0.08] pb-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
            <div>
              <div className="flex items-center gap-4">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-[#10233c] text-lg font-bold text-blue-300">
                  AF
                </div>

                <div>
                  <h1 className="text-xl font-bold tracking-[-0.025em] text-white md:text-2xl">
                    Alfirdaus Demo School
                  </h1>

                  <p className="mt-1 text-sm font-medium text-[#00d89c]">
                    Good day, Administrator · School overview
                  </p>
                </div>
              </div>

              <p className="mt-7 inline-flex rounded-full border border-purple-500/40 bg-purple-500/15 px-4 py-1.5 text-xs font-medium text-purple-200">
                Administrator Dashboard
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setAdminPanel("classes")}
                className="rounded-2xl bg-[#087f59] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#09996c]"
              >
                Manage Classes
              </button>

              <button
                type="button"
                onClick={() => setAdminPanel("teachers")}
                className="rounded-2xl bg-[#2457f5] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#3466ff]"
              >
                Manage Teachers
              </button>

              <button
                type="button"
                onClick={() => setAdminPanel("report")}
                className="rounded-2xl bg-[#078f65] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#09a575]"
              >
                Generate Report
              </button>
            </div>
          </div>
        </header>

        {/* Stats */}
        <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AdminStatCard
            value={String(demoClasses.length)}
            label="Active Classes"
            accent="#3b82f6"
            icon="▦"
          />

          <AdminStatCard
            value={String(totalStudents)}
            label="Total Students"
            accent="#00c98d"
            icon="♙"
          />

          <AdminStatCard
            value="W2"
            label="First Term 2026/2027"
            accent="#b04cff"
            icon="□"
          />

          <AdminStatCard
            value={String(42 + localAtRisk)}
            label="At-Risk · Demo school"
            accent="#ff4054"
            icon="△"
          />
        </section>

        {/* Search */}
        <label className="mt-7 flex min-h-13 items-center gap-3 rounded-2xl border border-white/[0.09] bg-[#0d182c] px-5">
          <span className="text-white/40">⌕</span>

          <input
            value={classSearch}
            onChange={(event) => setClassSearch(event.target.value)}
            placeholder="Search classes..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
        </label>

        {/* Leaderboard */}
        <section className="mt-9">
          <div className="flex items-center gap-3">
            <span className="text-xl text-[#00d89c]">↗</span>

            <h2 className="text-xl font-bold tracking-[-0.025em] text-white md:text-2xl">
              Class Performance Leaderboard
            </h2>
          </div>

          <div className="mt-6 space-y-3">
            {visibleClasses.length ? (
              visibleClasses.map((item, index) => (
                <ClassCard
                  key={item.id}
                  item={item}
                  rank={index + 1}
                  open={() => setSelectedClass(item)}
                />
              ))
            ) : (
              <div className="rounded-3xl border border-white/[0.08] bg-[#0d182c] p-10 text-center">
                <p className="text-sm text-white/50">
                  No classes match your search.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Demo context */}
        <section className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/[0.08] bg-[#0c172b] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#62e8be]">
              Teacher activity
            </p>

            <p className="mt-4 text-2xl font-bold text-white">
              84%
            </p>

            <p className="mt-2 text-sm leading-6 text-white/50">
              Demo teaching staff have submitted activity this week.
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#0c172b] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.13em] text-blue-300">
              Programme target
            </p>

            <p className="mt-4 text-2xl font-bold text-white">
              6 Safhas
            </p>

            <p className="mt-2 text-sm leading-6 text-white/50">
              Standard weekly demo target across the Tahfeez programme.
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#0c172b] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.13em] text-amber-300">
              Intervention
            </p>

            <p className="mt-4 text-2xl font-bold text-white">
              {localAtRisk}
            </p>

            <p className="mt-2 text-sm leading-6 text-white/50">
              Students in the teacher demo currently require close attention.
            </p>
          </div>
        </section>
      </main>

      {selectedClass ? (
        <ClassDetailModal
          item={selectedClass}
          close={() => setSelectedClass(null)}
        />
      ) : null}

      {adminPanel ? (
        <AdminPanelModal
          panel={adminPanel}
          close={() => setAdminPanel(null)}
        />
      ) : null}
    </>
  );
}

function AdminStatCard({
  value,
  label,
  accent,
  icon,
}: {
  value: string;
  label: string;
  accent: string;
  icon: string;
}) {
  return (
    <article
      className="rounded-3xl border border-white/[0.09] bg-[#0c172b] p-5 md:p-6"
      style={{
        borderLeftWidth: 4,
        borderLeftColor: accent,
      }}
    >
      <div
        className="flex size-10 items-center justify-center rounded-xl text-lg"
        style={{
          color: accent,
          backgroundColor: `${accent}15`,
        }}
      >
        {icon}
      </div>

      <p className="mt-4 text-3xl font-bold tracking-[-0.04em] text-white">
        {value}
      </p>

      <p className="mt-1 text-sm text-white/50">{label}</p>
    </article>
  );
}

function ClassCard({
  item,
  rank,
  open,
}: {
  item: DemoClass;
  rank: number;
  open: () => void;
}) {
  const percentage = Math.min(100, (item.average / item.target) * 100);

  const onTarget = item.average >= item.target;

  return (
    <button
      type="button"
      onClick={open}
      className="relative block w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0d182c] text-left transition-all hover:border-white/[0.16] hover:bg-[#101d34]"
    >
      <div
        className="absolute inset-y-0 left-0 bg-amber-500/[0.08]"
        style={{
          width: `${percentage}%`,
        }}
        aria-hidden="true"
      />

      <div
        className="absolute bottom-0 left-0 h-1 bg-amber-500"
        style={{
          width: `${percentage}%`,
        }}
        aria-hidden="true"
      />

      <div className="relative flex items-center gap-5 p-5 md:p-6">
        <span className="w-9 shrink-0 text-center text-xl font-bold text-white/70">
          {rank <= 3 ? ["🥇", "🥈", "🥉"][rank - 1] : `#${rank}`}
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-white md:text-lg">
            {item.name}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-white/50">
              {item.students} students
            </span>

            <span className="text-white/25">·</span>

            <span
              className={
                onTarget ? "text-[#54e4b8]" : "text-amber-400"
              }
            >
              {onTarget ? "On Target" : "Below Target"}
            </span>

            <span className="text-white/25">·</span>

            <span className="text-white/45">{item.teacher}</span>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p className="text-xl font-bold text-[#00d89c] md:text-2xl">
            {item.average.toFixed(1)}
          </p>

          <p className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-white/40">
            of {item.target}/wk
          </p>
        </div>

        <span className="hidden text-xl text-white/30 sm:block">›</span>
      </div>
    </button>
  );
}

function ClassDetailModal({
  item,
  close,
}: {
  item: DemoClass;
  close: () => void;
}) {
  const percentage = Math.min(100, (item.average / item.target) * 100);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="class-title"
    >
      <div className="w-full max-w-xl rounded-3xl border border-white/[0.1] bg-[#0d182c] shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/[0.08] p-6">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#5ce6bc]">
              Class overview
            </p>

            <h2
              id="class-title"
              className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white"
            >
              {item.name}
            </h2>

            <p className="mt-1 text-sm text-white/45">
              {item.teacher}
            </p>
          </div>

          <button
            type="button"
            onClick={close}
            className="flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-white/65 hover:bg-white/[0.1] hover:text-white"
            aria-label="Close class overview"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-3 gap-3">
            <MiniMetric label="Students" value={String(item.students)} />
            <MiniMetric label="Weekly target" value={String(item.target)} />
            <MiniMetric label="Average" value={item.average.toFixed(1)} />
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/55">
                Target achievement
              </span>

              <span className="text-sm font-bold text-[#00d89c]">
                {Math.round(percentage)}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-[#00b981]"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#07101f] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">
              Demo insight
            </p>

            <p className="mt-3 text-sm leading-7 text-white/60">
              {item.average >= item.target
                ? "This class is currently meeting its weekly Hifz target."
                : `This class is averaging ${(
                    item.target - item.average
                  ).toFixed(
                    1,
                  )} Safhas below its weekly target and may require intervention.`}
            </p>
          </div>

          <button
            type="button"
            onClick={close}
            className="mt-7 min-h-12 w-full rounded-xl bg-[#087f59] text-sm font-bold text-white hover:bg-[#09996c]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function MiniMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#07101f] p-4">
      <p className="text-[0.58rem] uppercase tracking-[0.1em] text-white/35">
        {label}
      </p>

      <p className="mt-2 text-xl font-bold text-white">{value}</p>
    </div>
  );
}

function AdminPanelModal({
  panel,
  close,
}: {
  panel: "classes" | "teachers" | "report";
  close: () => void;
}) {
  const content = {
    classes: {
      eyebrow: "Manage classes",
      title: "Programme structure",
      description:
        "In the real system, administrators create classes, assign weekly targets, connect teachers, and manage programme structure.",
    },
    teachers: {
      eyebrow: "Manage teachers",
      title: "Teaching team",
      description:
        "The production system gives administrators visibility into teacher assignments and the classes each teacher manages.",
    },
    report: {
      eyebrow: "Generate report",
      title: "School-wide reporting",
      description:
        "Administrators can turn recorded Hifz activity into structured reporting without reconstructing progress from paper records.",
    },
  }[panel];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
    >
      <div className="w-full max-w-lg rounded-3xl border border-white/[0.1] bg-[#0d182c] p-6 shadow-2xl md:p-8">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#e8c068]">
              {content.eyebrow}
            </p>

            <h2
              id="admin-panel-title"
              className="mt-3 text-2xl font-bold tracking-[-0.03em] text-white"
            >
              {content.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={close}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-white/65 hover:bg-white/[0.1] hover:text-white"
            aria-label="Close administrator panel"
          >
            ×
          </button>
        </div>

        <p className="mt-5 text-sm leading-7 text-white/60">
          {content.description}
        </p>

        {panel === "classes" ? <ClassesPreview /> : null}
        {panel === "teachers" ? <TeachersPreview /> : null}
        {panel === "report" ? <ReportPreview /> : null}

        <p className="mt-6 rounded-2xl border border-[#e8c068]/15 bg-[#e8c068]/[0.05] p-4 text-xs leading-6 text-white/50">
          Interactive demo only. No changes are stored and no production data is
          connected.
        </p>

        <button
          type="button"
          onClick={close}
          className="mt-6 min-h-12 w-full rounded-xl bg-[#087f59] text-sm font-bold text-white hover:bg-[#09996c]"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function ClassesPreview() {
  return (
    <div className="mt-6 space-y-2">
      {demoClasses.slice(0, 4).map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#07101f] px-4 py-3"
        >
          <div>
            <p className="text-sm font-semibold text-white">{item.name}</p>
            <p className="mt-1 text-xs text-white/35">{item.teacher}</p>
          </div>

          <span className="text-xs text-white/45">
            {item.students} students
          </span>
        </div>
      ))}
    </div>
  );
}

function TeachersPreview() {
  const teachers = [
    ["Ustadh Ahmad", "Tahfeez 1"],
    ["Ustadh Ibrahim", "Huffaz 1"],
    ["Ustadhah Maryam", "Raudah 1"],
    ["Ustadh Abdullah", "Tahfeez 2"],
  ];

  return (
    <div className="mt-6 space-y-2">
      {teachers.map(([teacher, assignment]) => (
        <div
          key={teacher}
          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#07101f] px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-blue-500/15 text-xs font-bold text-blue-300">
              {teacher
                .split(" ")
                .slice(-1)[0]
                .slice(0, 1)}
            </span>

            <p className="text-sm font-semibold text-white">{teacher}</p>
          </div>

          <span className="text-xs text-white/40">{assignment}</span>
        </div>
      ))}
    </div>
  );
}

function ReportPreview() {
  return (
    <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#07101f] p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#59e4ba]">
            First Term · Week 2
          </p>

          <p className="mt-2 text-lg font-bold text-white">
            Hifz Programme Summary
          </p>
        </div>

        <span className="text-2xl">▤</span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <MiniMetric label="Classes" value="6" />
        <MiniMetric label="Students" value="135" />
        <MiniMetric label="Avg." value="4.1" />
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.08]">
        <div className="h-full w-[68%] rounded-full bg-[#00b981]" />
      </div>

      <p className="mt-3 text-xs leading-5 text-white/40">
        68% of the weekly programme target completed across the demo school.
      </p>
    </div>
  );
}