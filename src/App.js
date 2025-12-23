import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Tables from "./pages/Tables";
import Movies from "./pages/Movies";
import Dashboard from "./pages/Dashboard";
import Kanban from "./pages/Kanban";
import Analytics from "./pages/Analytics";
import CalendarPage from "./Calendar";

export default function App() {
  return (
    <div className="flex min-h-screen dark:bg-gray-900 dark:text-white">
      <Sidebar />

      <div className="ml-60 w-full">
        <Topbar />

        <div className="p-6">
          <Routes>
            <Route path="/movies" element={<Movies />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/kanban" element={<Kanban />} />
            <Route path="/analytics" element={<Analytics />} /><Route path="/tables" element={<Tables />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}





