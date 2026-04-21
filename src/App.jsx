import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Subject from "./pages/Subject";
import ChapterDetail from "./pages/ChapterDetail";
import Dashboard from "./pages/Dashboard";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Home />} />
        <Route path="/subject/:id" element={<Subject />} />
        <Route
          path="/subject/:id/chapter/:chapterId"
          element={<ChapterDetail />}
        />
        {/* catch wrong routes */}
        <Route path="/subject" element={<Navigate to="/subject/1" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
