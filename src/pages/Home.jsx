import { useNavigate } from "react-router-dom";
import { subjects } from "../data/subjects";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5f3ee]">
      {/* Header */}
      {/* <header className="sticky top-0 z-20 bg-[#f5f3ee]/95 backdrop-blur-md border-b border-black/6 px-5 py-3.5">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#0e0e10] flex items-center justify-center">
              <span className="text-emerald-400 font-black text-sm leading-none">
                N
              </span>
            </div>
            <span className="font-black text-[#0e0e10] text-lg tracking-tight">
              Nu<span className="text-emerald-600">v</span>ance
            </span>
          </div>
          <span className="text-[11px] font-semibold text-gray-400 tracking-wider uppercase hidden sm:block">
            NU · Chemistry
          </span>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-[12px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-colors"
          >
            Dashboard
          </button>
        </div>
      </header> */}

      <header className="sticky top-0 z-20 bg-[#f5f3ee]/95 backdrop-blur-md border-b border-black/6 px-5 py-3.5">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#0e0e10] flex items-center justify-center">
              <span className="text-emerald-400 font-black text-sm leading-none">
                N
              </span>
            </div>
            <span className="font-black text-[#0e0e10] text-lg tracking-tight">
              Nu<span className="text-emerald-600">v</span>ance
            </span>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-[12px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-colors"
          >
            Dashboard
          </button>
        </div>
      </header>

      <div className="max-w-xl mx-auto">
        {/* Hero */}
        <div className="px-5 pt-8 pb-7">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-full mb-5 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            জাতীয় বিশ্ববিদ্যালয় · BSc Honours
          </div>

          <h2 className="font-serif text-[2.6rem] font-black leading-[1.1] tracking-tight text-[#0e0e10] mb-3">
            পরীক্ষায়{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-emerald-600">সঠিক</span>
              <span className="absolute bottom-1 left-0 right-0 h-[6px] bg-emerald-200/60 -skew-x-2 rounded" />
            </span>{" "}
            জায়গায় পড়।
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed">
            Previous year analysis দিয়ে কোন chapter কতটা important — সব এক
            জায়গায়।
          </p>
        </div>

        {/* Stats Strip */}
        <div className="mx-5 mb-7 grid grid-cols-3 gap-2">
          {[
            { val: "5+", label: "Years Analyzed" },
            {
              val: subjects.reduce((a, s) => a + s.totalChapters, 0) + "+",
              label: "Chapters",
            },
            { val: subjects.length, label: "Subjects" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-black/8 rounded-xl p-3 text-center"
            >
              <p className="text-[22px] font-black font-serif text-[#0e0e10] leading-none mb-0.5">
                {stat.val}
              </p>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        {/* Top Chapters Preview */}
        <div className="mx-5 mb-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-3">
            সবচেয়ে গুরুত্বপূর্ণ Chapters
          </p>
          <div className="bg-white border border-black/8 rounded-2xl overflow-hidden">
            {subjects
              .flatMap((s) =>
                s.chapters
                  .filter((c) => c.priority === "High")
                  .map((c) => ({ ...c, subjectName: s.nameEn })),
              )
              .sort((a, b) => b.examFrequency - a.examFrequency)
              .slice(0, 5)
              .map((chapter, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 border-b border-black/5 last:border-0"
                >
                  <span className="text-[13px] font-black text-gray-300 w-5 text-center">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#0e0e10] truncate">
                      {chapter.name}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {chapter.subjectName}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                    {chapter.examFrequency}x
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Subjects */}
        <div className="px-5 pb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-3">
            Subjects
          </p>
          <div className="flex flex-col gap-3">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onClick={() => navigate(`/subject/${subject.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SubjectCard({ subject, onClick }) {
  const highCount = subject.chapters.filter(
    (c) => c.priority === "High",
  ).length;
  const medCount = subject.chapters.filter(
    (c) => c.priority === "Medium",
  ).length;
  const progress = JSON.parse(
    localStorage.getItem(`progress_${subject.id}`) || "[]",
  );
  const progressPct = Math.round(
    (progress.length / subject.totalChapters) * 100,
  );

  return (
    <button
      onClick={onClick}
      className="group w-full text-left bg-white border border-black/8 rounded-2xl overflow-hidden hover:border-emerald-400/60 hover:shadow-lg hover:shadow-emerald-900/5 transition-all duration-200 active:scale-[0.99]"
    >
      {/* Top accent bar */}
      <div className="h-[3px] w-full bg-gray-100 group-hover:bg-emerald-500 transition-colors duration-300" />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-[17px] font-bold text-[#0e0e10] leading-tight mb-0.5">
              {subject.name}
            </h3>
            <p className="text-[12px] text-gray-400">
              {subject.nameEn} · {subject.code}
            </p>
          </div>
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#0e0e10] flex items-center justify-center group-hover:bg-emerald-600 transition-colors duration-200">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Priority pills */}
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            {highCount} High
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            {medCount} Medium
          </span>
          <span className="ml-auto text-[11px] font-bold text-gray-400">
            {subject.totalChapters} ch
          </span>
        </div>

        {/* Progress */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[11px] text-gray-400 font-medium">
              Progress
            </span>
            <span className="text-[11px] font-bold text-emerald-600">
              {progressPct}%
            </span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </button>
  );
}
