import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

const events = [
  {
    title: "Avatar Show",
    start: new Date(2025, 11, 17, 10),
    end: new Date(2025, 11, 17, 13),
  },
  {
    title: "Interstellar Show",
    start: new Date(2025, 11, 18, 15),
    end: new Date(2025, 11, 18, 18),
  },
];

export default function CalendarPage() {
  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Movie Schedule</h2>

      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 500 }}
        />
      </div>
    </>
  );
}





