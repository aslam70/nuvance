import { useParams, useNavigate } from "react-router-dom";
import { subjects } from "../data/subjects";
import { useState, useEffect } from "react";

const PRIORITY = {
  High: {
    label: "High",
    dot: "#e24b4a",
    bg: "#fcebeb",
    text: "#a32d2d",
    border: "#f09595",
  },
  Medium: {
    label: "Medium",
    dot: "#ef9f27",
    bg: "#faeeda",
    text: "#854f0b",
    border: "#fac775",
  },
  Low: {
    label: "Optional",
    dot: "#888780",
    bg: "#f1efe8",
    text: "#5f5e5a",
    border: "#d3d1c7",
  },
};

export default function Subject() {
  const { id } = useParams();
  const navigate = useNavigate();
  const subject = subjects.find((s) => s.id === Number(id));

  const [completed, setCompleted] = useState(() =>
    JSON.parse(localStorage.getItem(`progress_${id}`) || "[]"),
  );

  useEffect(() => {
    localStorage.setItem(`progress_${id}`, JSON.stringify(completed));
  }, [completed, id]);

  if (!subject)
    return (
      <div className="min-h-screen bg-[#f7f5f0] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#888780] mb-4">Subject খুঁজে পাওয়া যায়নি।</p>
          <button
            onClick={() => navigate(-1)}
            className="text-[#1d9e75] font-semibold"
          >
            ← ফিরে যান
          </button>
        </div>
      </div>
    );

  const toggle = (e, chId) => {
    e.stopPropagation();
    setCompleted((prev) =>
      prev.includes(chId) ? prev.filter((c) => c !== chId) : [...prev, chId],
    );
  };

  const pct = Math.round((completed.length / subject.totalChapters) * 100);
  const sorted = [...subject.chapters].sort(
    (a, b) =>
      ({ High: 0, Medium: 1, Low: 2 })[a.priority] -
      { High: 0, Medium: 1, Low: 2 }[b.priority],
  );

  return (
    <div className="min-h-screen bg-[#f7f5f0] pb-24">
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-30 bg-[#f7f5f0]/90 backdrop-blur-sm border-b border-black/8 px-5 py-3.5">
        <div className="max-w-xl mx-auto flex items-center gap-3">
          <BackBtn onClick={() => navigate(-1)} />
          <div className="leading-tight">
            <h1 className="font-bold text-[17px] text-[#0e0e10] leading-tight">
              {subject.name}
            </h1>
            <p className="text-[11px] text-[#888780] font-medium uppercase tracking-wider mt-0.5">
              {subject.nameEn}
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-5">
        {/* ── PROGRESS CARD ── */}
        <div className="mt-6 mb-6 relative overflow-hidden bg-[#0e0e10] rounded-[1.6rem] p-7 text-white">
          <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-[#1d9e75]/20 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-6 -left-4 w-28 h-28 rounded-full bg-white/5 blur-xl pointer-events-none" />

          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1d9e75] mb-3">
            Learning Journey
          </p>
          <div className="flex items-end justify-between mb-5">
            <span className="font-serif text-[3.4rem] font-black text-white leading-none">
              {pct}%
            </span>
            <div className="text-right">
              <p className="text-[1.6rem] font-black leading-none">
                {completed.length}
                <span className="text-[#888780] text-[1rem] font-semibold">
                  /{subject.totalChapters}
                </span>
              </p>
              <p className="text-[11px] text-[#888780] uppercase tracking-wide mt-1">
                Chapters Done
              </p>
            </div>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1d9e75] rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* ── SECTION LABEL ── */}
        <div className="flex items-center justify-between mb-4 px-1">
          <p className="text-[11px] font-bold text-[#888780] uppercase tracking-widest">
            Chapters
          </p>
          <span className="text-[11px] bg-[#0e0e10] text-[#888780] px-2.5 py-1 rounded-lg font-semibold">
            Priority Sort
          </span>
        </div>

        {/* ── CHAPTER LIST ── */}
        <div className="flex flex-col gap-3">
          {sorted.map((ch) => (
            <ChapterCard
              key={ch.id}
              chapter={ch}
              isCompleted={completed.includes(ch.id)}
              onToggle={(e) => toggle(e, ch.id)}
              onClick={() => navigate(`/subject/${id}/chapter/${ch.id}`)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

function ChapterCard({ chapter, isCompleted, onToggle, onClick }) {
  const p = PRIORITY[chapter.priority] || PRIORITY.Low;

  return (
    <div
      onClick={onClick}
      className={`group bg-white border rounded-[1.3rem] p-5 transition-all active:scale-[0.985] cursor-pointer ${
        isCompleted
          ? "border-black/5 opacity-60"
          : "border-black/8 hover:border-[#1d9e75]/30 hover:shadow-[0_4px_20px_rgba(29,158,117,0.06)]"
      }`}
    >
      <div className="flex items-start gap-4">
        {/* checkbox */}
        <button
          onClick={onToggle}
          className={`mt-0.5 w-7 h-7 rounded-xl border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            isCompleted
              ? "bg-[#1d9e75] border-[#1d9e75]"
              : "border-black/15 bg-white group-hover:border-[#1d9e75]/40"
          }`}
        >
          {isCompleted && (
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          {/* badges */}
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            <span
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-lg border"
              style={{ background: p.bg, color: p.text, borderColor: p.border }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: p.dot }}
              />
              {p.label}
            </span>
            {chapter.hasMath && (
              <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-lg bg-[#eeedfe] text-[#3c3489] border border-[#afa9ec]">
                Math
              </span>
            )}
          </div>

          <h4
            className={`text-[15px] font-bold leading-snug mb-1 ${isCompleted ? "line-through text-[#888780]" : "text-[#0e0e10]"}`}
          >
            {chapter.name}
          </h4>
          <p className="text-[12px] text-[#888780] truncate">
            {chapter.nameEn}
          </p>

          {/* meta row */}
          <div className="mt-3.5 flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md bg-[#e1f5ee] flex items-center justify-center">
              <svg width="10" height="10" fill="#1d9e75" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <span className="text-[11px] font-bold text-[#888780] uppercase tracking-tight">
              {chapter.examFrequency}× Exam এ এসেছে
            </span>
          </div>
        </div>

        {/* arrow */}
        <div className="self-center w-7 h-7 rounded-full bg-[#f7f5f0] flex items-center justify-center flex-shrink-0">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#888780"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BackBtn({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-black/8 text-[#888780] hover:text-[#0e0e10] hover:border-black/15 transition-all active:scale-95 flex-shrink-0"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M9 2L4 7L9 12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
