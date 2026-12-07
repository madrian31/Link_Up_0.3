import CalendarView from "../../components/CalendarView";
import "./Calendar.css";

export default function Calendar() {
    return (
        <main className="calendar-page">
            <h1 className="calendar-page__title">Calendar</h1>
            <CalendarView />
        </main>
    );
}