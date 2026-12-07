import { useState } from "react";
import CalendarView from "../../components/CalendarView";
import CalendarEventsSidebar from "../../components/CalendarEventsSidebar";
import "./Calendar.css";

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Pansamantala: palitan ng Firebase data mo (tingnan ang tala sa baba)
  const events: any[] = [];

  return (
    <main className="calendar-page">
      <h1 className="calendar-page__title">Calendar</h1>

      <div className="calendar-layout">
        <CalendarView
          onSelect={setSelectedDate}
          markedDates={events.map((e) => e.date)}
        />
        <CalendarEventsSidebar
          events={events}
          selectedDate={selectedDate}
        />
      </div>
    </main>
  );
}