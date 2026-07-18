import { Routes, Route, Navigate } from "react-router-dom"
import Welcome from "@/pages/Welcome"
import Home from "@/pages/Home"
import VideoPage from "@/pages/VideoPage"
import CalendarPage from "@/pages/CalendarPage"
import ProfilePage from "@/pages/ProfilePage"
import TasksPage from "@/pages/TasksPage"
import MinePage from "@/pages/MinePage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/home" element={<Home />} />
      <Route path="/video" element={<VideoPage />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/mine" element={<MinePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
