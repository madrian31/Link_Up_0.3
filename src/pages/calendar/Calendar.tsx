import { useState } from "react";
import CalendarView from "../../components/Calendar/CalendarView";
import CalendarEventsSidebar from "../../components/Calendar/CalendarEventsSidebar";
import { useGetEvents } from "../../hooks/useCalendar";
import "./Calendar.css";

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const { calendarEvents, loading, error, fetchEvents } = useGetEvents();

  return (
    <main className="calendar-page">
      <h1 className="calendar-page__title">Calendar</h1>

      <div className="calendar-layout">
        <CalendarView
          onSelect={setSelectedDate}
          markedDates={calendarEvents.map((event) => event.date)}
          onEventsChanged={fetchEvents}
        />
        <CalendarEventsSidebar
          events={calendarEvents}
          selectedDate={selectedDate}
          loading={loading}
          error={error}
          onAddEvent={fetchEvents}
        />
      </div>
    </main>
  );
}