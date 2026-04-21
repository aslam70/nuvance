import { useParams, useNavigate } from "react-router-dom";
import { subjects } from "../data/subjects";

const PRIORITY = {
  High: {
    label: "High Priority",
    dot: "#e24b4a",
    bg: "#fcebeb",
    text: "#a32d2d",
    border: "#f09595",
  },
  Medium: {
    label: "Medium Priority",
    dot: "#ef9f27",
    bg: "#faeeda",
    text: "#854f0b",
    border: "#fac775",
  },
  Low: {
    label: "Low Priority",
    dot: "#888780",
    bg: "#f1efe8",
    text: "#5f5e5a",
    border: "#d3d1c7",
  },
};

export default function ChapterDetail() {
  const { id, chapterId } = useParams();
  const navigate = useNavigate();
  const subject = subjects.find((s) => s.id === Number(id));
  const chapter = subject?.chapters.find((c) => c.id === Number(chapterId));

  if (!chapter)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f5f0]">
        <p className="text-[#888780] text-sm">Chapter পাওয়া যায়নি।</p>
      </div>
    );

  const completed = JSON.parse(localStorage.getItem(`progress_${id}`) || "[]");
  const isCompleted = completed.includes(chapter.id);

  const toggleComplete = () => {
    const updated = isCompleted
      ? completed.filter((c) => c !== chapter.id)
      : [...completed, chapter.id];
    localStorage.setItem(`progress_${id}`, JSON.stringify(updated));
    navigate(-1);
  };

  const p = PRIORITY[chapter.priority] || PRIORITY.Low;

  return (
    <div className="min-h-screen bg-[#f7f5f0]">
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-20 bg-[#f7f5f0]/90 backdrop-blur-sm border-b border-black/8 px-5 py-3.5 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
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
        <span className="text-[14px] text-[#888780] truncate">
          {subject?.name}
        </span>
      </header>

      <div className="max-w-lg mx-auto px-5 pt-6 pb-32">
        {/* ── BADGES ── */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full border"
            style={{ background: p.bg, color: p.text, borderColor: p.border }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: p.dot }}
            />
            {p.label}
          </span>
          {chapter.hasMath && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full border bg-[#eeedfe] text-[#3c3489] border-[#afa9ec]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7f77dd] flex-shrink-0" />
              Math Problems
            </span>
          )}
        </div>

        {/* ── TITLE ── */}
        <h1 className="font-serif text-[2rem] font-black leading-tight tracking-tight text-[#0e0e10] mb-1">
          {chapter.name}
        </h1>
        <p className="text-[13px] text-[#888780] mb-7">{chapter.nameEn}</p>

        {/* ── FREQUENCY CARD ── */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0e0e10] text-white p-6 mb-4">
          <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#1d9e75]/15 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-6 w-32 h-32 rounded-full bg-white/5 blur-xl pointer-events-none" />
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1d9e75] mb-2 relative">
            Exam Frequency
          </p>
          <div className="flex items-end gap-2 mb-2 relative">
            <span className="font-serif text-[3.2rem] font-black text-[#1d9e75] leading-none">
              {chapter.examFrequency}
            </span>
            <span className="text-[1.4rem] font-black text-[#1d9e75]/50 mb-1">
              ×
            </span>
          </div>
          <p className="text-[13px] text-white/50 leading-relaxed relative">
            এই chapter থেকে previous exams এ প্রশ্ন এসেছে
          </p>
        </div>

        {/* ── STATS ROW ── */}
        {/* ── STATS ROW ── */}
        <div
          className={`grid gap-3 mb-4 ${chapter.hasMath && chapter.helplineQuestions?.length > 0 ? "grid-cols-3" : "grid-cols-2"}`}
        >
          <StatCard
            label="Important Topics"
            value={chapter.importantTopics?.length ?? 0}
            color="#1d9e75"
          />
          {chapter.hasMath && (
            <StatCard
              label="Math Topics"
              value={chapter.mathTopics?.length ?? 0}
              color="#7f77dd"
            />
          )}
          {chapter.helplineQuestions?.length > 0 && (
            <StatCard
              label="Helpline Q's"
              value={chapter.helplineQuestions.length}
              color="#378add"
            />
          )}
        </div>

        {/* ── IMPORTANT TOPICS ── */}
        <Card icon="📌" title="Important Topics" sub="99% chance in exam">
          <ul className="flex flex-col gap-2.5">
            {chapter.importantTopics.map((t, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-[14px] text-[#0e0e10] leading-relaxed"
              >
                <span className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[#1d9e75] flex-shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </Card>

        {/* ── MATH TOPICS ── */}
        {chapter.hasMath && chapter.mathTopics?.length > 0 && (
          <Card icon="🔢" title="Mathematical Problems" sub="Solve করতে হবে">
            <ul className="flex flex-col gap-2.5">
              {chapter.mathTopics.map((t, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[14px] text-[#0e0e10] leading-relaxed"
                >
                  <span className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[#7f77dd] flex-shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* ── HELPLINE QUESTIONS ── */}
        {chapter.helplineQuestions?.length > 0 && (
          <Card
            icon="💡"
            title="Helpline Questions"
            sub="বইয়ের গুরুত্বপূর্ণ প্রশ্ন নম্বর"
          >
            <div className="flex flex-wrap gap-2">
              {chapter.helplineQuestions.map((q) => (
                <span
                  key={q}
                  className="w-9 h-9 rounded-full bg-[#e1f5ee] border border-[#9fe1cb] text-[#0f6e56] text-[13px] font-bold flex items-center justify-center"
                >
                  {q}
                </span>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* ── FLOATING CTA ── */}
      <div
        className="fixed bottom-0 left-0 right-0 px-5 pb-7 pt-5"
        style={{
          background: "linear-gradient(to top, #f7f5f0 60%, transparent)",
        }}
      >
        <div className="max-w-lg mx-auto">
          <button
            onClick={toggleComplete}
            className={`w-full py-4 rounded-2xl font-semibold text-[15px] tracking-wide transition-all active:scale-[0.98] ${
              isCompleted
                ? "bg-white border border-black/10 text-[#888780] hover:bg-black/5"
                : "bg-[#0e0e10] text-white hover:bg-[#1d9e75] shadow-xl shadow-black/10"
            }`}
          >
            {isCompleted
              ? "✓  Completed — Undo করো"
              : "Complete হিসেবে Mark করো"}
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-white border border-black/8 rounded-2xl p-4">
      <p className="text-[10px] text-[#888780] font-semibold uppercase tracking-wider mb-1">
        {label}
      </p>
      <p
        className="font-serif text-[2rem] font-black leading-none"
        style={{ color }}
      >
        {value}
      </p>
    </div>
  );
}

function Card({ icon, title, sub, children }) {
  return (
    <div className="bg-white border border-black/8 rounded-2xl p-5 mb-3">
      <div className="mb-4">
        <h3 className="font-semibold text-[15px] text-[#0e0e10] flex items-center gap-1.5">
          <span style={{ fontSize: "15px" }}>{icon}</span>
          {title}
        </h3>
        {sub && (
          <p className="text-[11px] text-[#888780] mt-0.5 ml-[22px]">{sub}</p>
        )}
      </div>
      {children}
    </div>
  );
}
