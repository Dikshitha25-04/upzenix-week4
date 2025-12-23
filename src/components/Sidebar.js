// import { Home, Calendar, Layout, BarChart } from "lucide-react";
// import { Link } from "react-router-dom";

// export default function Sidebar() {
//   return (
//     <div className="w-60 h-screen bg-gray-900 text-white p-4 fixed">
//       <h1 className="text-xl font-bold mb-6">🎬 Movie Admin</h1>

//       <nav className="space-y-4">
//         <Link to="/" className="flex gap-2 items-center">
//           <Home size={18} /> Dashboard
//         </Link>
//         <Link to="/calendar" className="flex gap-2 items-center">
//           <Calendar size={18} /> Calendar
//         </Link>
//         <Link to="/kanban" className="flex gap-2 items-center">
//           <Layout size={18} /> Kanban
//         </Link>
//         <Link to="/analytics" className="flex gap-2 items-center">
//           <BarChart size={18} /> Analytics
//         </Link>
//       </nav>
//     </div>
//   );
// }




import { Home, Calendar, Layout, BarChart, Table } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-gray-800 text-white p-4 fixed">
      <h1 className="text-xl font-bold mb-6">🎬 Movie Admin</h1>

      <nav className="space-y-4">
        <Link to="/movies">🎬 Movies</Link>
        <Link to="/" className="flex gap-2 items-center">
          <Home size={18} /> Dashboard
        </Link>
        <Link to="/calendar" className="flex gap-2 items-center">
          <Calendar size={18} /> Calendar
        </Link>
        <Link to="/kanban" className="flex gap-2 items-center">
          <Layout size={18} /> Kanban
        </Link>
        <Link to="/analytics" className="flex gap-2 items-center">
          <BarChart size={18} /> Analytics
        </Link>
        <Link to="/tables" className="flex gap-2 items-center">
          <Table size={18} /> Tables
        </Link>
      </nav>
    </div>
  );
}
