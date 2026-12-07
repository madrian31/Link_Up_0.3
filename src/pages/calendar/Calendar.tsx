import CalendarView from "../../components/CalendarView";
import CalendarEventsSidebar from "../../components/CalendarEventsSidebar";

export default function Calendar() {
    return (
        <main className="calendar-page">
            <h1 className="calendar-page__title">Calendar</h1>

            <CalendarView />
            <CalendarEventsSidebar onEventClick={undefined} onAddEvent={undefined} />

        </main>
    );
}