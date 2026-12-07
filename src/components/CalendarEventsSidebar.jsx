import { useMemo } from "react";
import "./CalendarEventsSidebar.css";

// Sinusuportahan: Date, "YYYY-MM-DD" string, o Firestore Timestamp
const toDate = (value) => {
  if (!value) return null;
  if (typeof value.toDate === "function") return value.toDate();
  if (value instanceof Date) return value;
  const d = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  return isNaN(d) ? null : d;
};

const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export default function CalendarEventsSidebar({
  events = [],
  selectedDate = new Date(),
  onEventClick,
  onAddEvent,
}) {
  const { dayEvents, upcoming } = useMemo(() => {
    const withDates = events
      .map((e) => ({ ...e, _date: toDate(e.date) }))
      .filter((e) => e._date)
      .sort((a, b) => a._date - b._date);

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    return {
      dayEvents: withDates.filter((e) => isSameDay(e._date, selectedDate)),
      upcoming: withDates
        .filter((e) => e._date >= startOfToday && !isSameDay(e._date, selectedDate))
        .slice(0, 5),
    };
  }, [events, selectedDate]);

  const renderItem = (event) => (
    <li key={event.id}>
      <button className="events-item" onClick={() => onEventClick?.(event)}>
        <div className="events-item__date">
          <span className="events-item__month">
            {event._date.toLocaleDateString("en-US", { month: "short" })}
          </span>
          <span className="events-item__day">{event._date.getDate()}</span>
        </div>
        <div className="events-item__info">
          <span className="events-item__title">{event.title}</span>
          {(event.startTime || event.location) && (
            <span className="events-item__meta">
              {[event.startTime && `${event.startTime}${event.endTime ? ` – ${event.endTime}` : ""}`, event.location]
                .filter(Boolean)
                .join(" • ")}
            </span>
          )}
        </div>
      </button>
    </li>
  );

  return (
    <aside className="events-sidebar">
      <div className="events-sidebar__header">
        <div>
          <h2 className="events-sidebar__title">Events</h2>
          <p className="events-sidebar__subtitle">
            {selectedDate.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        {onAddEvent && (
          <button className="events-sidebar__add" onClick={onAddEvent}>
            + Add
          </button>
        )}
      </div>

      <section>
        <h3 className="events-sidebar__section">On this day</h3>
        {dayEvents.length ? (
          <ul className="events-list">{dayEvents.map(renderItem)}</ul>
        ) : (
          <p className="events-sidebar__empty">No Events Available</p>
        )}
      </section>

      <section>
        <h3 className="events-sidebar__section">Upcoming</h3>
        {upcoming.length ? (
          <ul className="events-list">{upcoming.map(renderItem)}</ul>
        ) : (
          <p className="events-sidebar__empty">No Upcoming Events</p>
        )}
      </section>
    </aside>
  );
}