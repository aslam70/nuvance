import { useNavigate } from "react-router-dom";
import { subjects } from "../data/subjects";

export default function Dashboard() {
  const navigate = useNavigate();

  // Calculate stats per subject
  const subjectStats = subjects.map((subject) => {
    const completed = JSON.parse(
      localStorage.getItem(`progress_${subject.id}`) || "[]"
    );
    const pct = Math.round((completed.length / subject.totalChapters) * 100);
    const highTotal = subject.chapters.filter((c) => c.priority === "High").length;
    const highDone = subject.chapters.filter(
      (c) => c.priority === "High" && completed.includes(c.id)
    ).length;
    return { ...subject, completed: completed.length, pct, highTotal, highDone };
  });

  // Overall stats
  const totalChapters = subjects.reduce((a, s) => a + s.totalChapters, 0);
  const totalCompleted = subjectStats.reduce((a, s) => a + s.completed, 0);
  const overallPct = Math.round((totalCompleted / totalChapters) * 100);

  const totalHigh = subjectStats.reduce((a, s) => a + s.highTotal, 0);
  const totalHighDone = subjectStats.reduce((a, s) => a + s.highDone, 0);

  // Motivational message
  const getMessage = () => {
    if (overallPct === 0) return "শুরু করো আজকেই 🚀";
    if (overallPct < 25) return "ভালো শুরু! চালিয়ে যাও 💪";
    if (overallPct < 50) return "অর্ধেক পথ বাকি, থামো না ⚡";
    if (overallPct < 75) return "অসাধারণ progress! 🔥";
    if (overallPct < 100) return "প্রায় শেষ! আর একটু 🎯";
    return "সব শেষ! তুমি প্রস্তুত 🎉";
  };

  return (
    <div className="min-h-screen bg-[#f5f3ee]">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-[#f5f3ee]/95 backdrop-blur-md border-b border-black/6 px-5 py-3.5">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/")}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-black/10 text-gray-500 hover:text-gray-900 hover:border-black/20 transition-all active:scale-95"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="font-black text-[#0e0e10] text-lg tracking-tight">
              Nu<span className="text-emerald-600">v</span>ance
            </span>
          </div>
          <span className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
            Dashboard
          </span>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-5 pt-6 pb-16">

        {/* Overall Progress Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0e0e10] text-white p-6 mb-4">
          <div className="absolute -top-12 -right-12 w-52 h-52 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-6 w-36 h-36 rounded-full bg-white/[0.03] blur-xl pointer-events-none" />

          <p className="text-[11px] font-bold tracking-[0.13em] uppercase text-emerald-400 mb-1 relative">
            সামগ্রিক অগ্রগতি
          </p>
          <p className="text-[15px] text-gray-400 mb-4 relative">{getMessage()}</p>

          {/* Big circular progress */}
          <div className="flex items-center gap-6 mb-5 relative">
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="white" strokeOpacity="0.06" strokeWidth="10" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="#1d9e75" strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - overallPct / 100)}`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[1.6rem] font-black font-serif text-emerald-400 leading-none">
                  {overallPct}%
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <p className="text-[11px] text-gray-500 uppercase tracking-wider mb-0.5">Chapters</p>
                <p className="text-xl font-black font-serif text-white leading-none">
                  {totalCompleted}
                  <span className="text-sm text-gray-500 font-normal"> / {totalChapters}</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-gray-500 uppercase tracking-wider mb-0.5">High Priority</p>
                <p className="text-xl font-black font-serif text-emerald-400 leading-none">
                  {totalHighDone}
                  <span className="text-sm text-gray-500 font-normal"> / {totalHigh}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Overall bar */}
          <div className="relative">
            <div className="h-2 bg-white/8 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <MiniStat
            label="মোট বিষয়"
            value={subjects.length}
            color="#1d9e75"
          />
          <MiniStat
            label="সম্পন্ন"
            value={totalCompleted}
            color="#378add"
          />
          <MiniStat
            label="বাকি"
            value={totalChapters - totalCompleted}
            color="#ef9f27"
          />
        </div>

        {/* Per-subject breakdown */}
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-3">
          Subject অনুযায়ী Progress
        </p>

        <div className="flex flex-col gap-3">
          {subjectStats.map((subject) => (
            <SubjectProgressCard
              key={subject.id}
              subject={subject}
              onClick={() => navigate(`/subject/${subject.id}`)}
            />
          ))}
        </div>

        {/* Empty state nudge */}
        {totalCompleted === 0 && (
          <div className="mt-4 bg-white border border-black/8 rounded-2xl p-5 text-center">
            <p className="text-2xl mb-2">📚</p>
            <p className="text-[14px] font-semibold text-[#0e0e10] mb-1">এখনো শুরু করোনি</p>
            <p className="text-[13px] text-gray-400 mb-4">High priority chapters দিয়ে শুরু করো</p>
            <button
              onClick={() => navigate("/")}
              className="bg-[#0e0e10] text-white text-[13px] font-semibold px-5 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors active:scale-95"
            >
              Subjects দেখো →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniStat({ label, value, color }) {
  return (
    <div className="bg-white border border-black/8 rounded-xl p-3.5 text-center">
      <p className="text-[1.6rem] font-black font-serif leading-none mb-0.5" style={{ color }}>
        {value}
      </p>
      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">{label}</p>
    </div>
  );
}

function SubjectProgressCard({ subject, onClick }) {
  const remaining = subject.totalChapters - subject.completed;
  const highRemaining = subject.highTotal - subject.highDone;

  return (
    <button
      onClick={onClick}
      className="group w-full text-left bg-white border border-black/8 rounded-2xl overflow-hidden hover:border-emerald-300 hover:shadow-sm transition-all duration-200 active:scale-[0.99]"
    >
      <div className="h-[3px] w-full bg-gray-100">
        <div
          className="h-full bg-emerald-500 transition-all duration-700"
          style={{ width: `${subject.pct}%` }}
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-[15px] font-bold text-[#0e0e10] leading-tight truncate">
              {subject.name}
            </h3>
            <p className="text-[12px] text-gray-400">{subject.nameEn}</p>
          </div>
          <span className="flex-shrink-0 text-[1.4rem] font-black font-serif text-emerald-600 leading-none">
            {subject.pct}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-700"
            style={{ width: `${subject.pct}%` }}
          />
        </div>

        {/* Chips */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-gray-500 font-medium">
            {subject.completed}/{subject.totalChapters} chapters
          </span>
          {highRemaining > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              {highRemaining} high priority বাকি
            </span>
          )}
          {highRemaining === 0 && subject.highTotal > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
              ✓ সব high priority শেষ
            </span>
          )}
        </div>
      </div>
    </button>
  );
}