import { useMemo, useState } from "react";
import { toDateKey } from "../../utils/date";
import "./CalendarEventsSidebar.css";
import CalendarEventModal from "./CalendarEventModal";

const toDate = (value) => {
  if (!value) return null;
  if (typeof value.toDate === "function") return value.toDate();
  if (value instanceof Date) return value;
  const d = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  return isNaN(d) ? null : d;
};

const formatTimeRange = (event) =>
  event.startTime
    ? `${event.startTime}${event.endTime ? ` – ${event.endTime}` : ""}`
    : null;

export default function CalendarEventsSidebar(props) {
  const {
    events = [],
    selectedDate,
    onEventClick,
    onAddEvent,
    loading = false,
    error = null,
  } = props;

  const [activeEvent, setActiveEvent] = useState(null);

  const activeDate = selectedDate ?? new Date();
  const selectedKey = toDateKey(activeDate);

  const { dayEvents, upcoming } = useMemo(() => {
    const withDates = events
      .map((e) => ({ ...e, _date: toDate(e.date) }))
      .filter((e) => e._date)
      .map((e) => ({ ...e, _key: toDateKey(e._date) }))
      .sort((a, b) => a._date - b._date);

    const todayKey = toDateKey(new Date());

    return {
      dayEvents: withDates.filter((e) => e._key === selectedKey),
      upcoming: withDates
        .filter((e) => e._key >= todayKey && e._key !== selectedKey)
        .slice(0, 5),
    };
  }, [events, selectedKey]);

  const handleItemClick = (event) => {
    setActiveEvent(event);   
    onEventClick?.(event);  
  };

  const closeModal = () => setActiveEvent(null);

  const renderItem = (event) => {
    const meta = [formatTimeRange(event), event.location]
      .filter(Boolean)
      .join(" • ");

    return (
      <li key={event.id}>
        <button
          type="button"
          className="events-item"
          onClick={() => handleItemClick(event)}
        >
          <div className="events-item__date">
            <span className="events-item__month">
              {event._date.toLocaleDateString("en-US", { month: "short" })}
            </span>
            <span className="events-item__day">{event._date.getDate()}</span>
          </div>
          <div className="events-item__info">
            <span className="events-item__title">
              {event.name ?? event.title ?? "Untitled event"}
            </span>
            {meta && <span className="events-item__meta">{meta}</span>}
          </div>
        </button>
      </li>
    );
  };

  return (
    <aside className="events-sidebar">
      <div className="events-sidebar__header">
        <div>
          <h2 className="events-sidebar__title">Events</h2>
          <p className="events-sidebar__subtitle">
            {activeDate.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {error && (
        <p className="events-sidebar__empty" role="alert">
          Unable to load events: {error.message}
        </p>
      )}

      <section>
        <h3 className="events-sidebar__section">On this day</h3>
        {loading ? (
          <p className="events-sidebar__empty">Loading events...</p>
        ) : dayEvents.length ? (
          <ul className="events-list">{dayEvents.map(renderItem)}</ul>
        ) : (
          <p className="events-sidebar__empty">No Events Available</p>
        )}
      </section>

      <section>
        <h3 className="events-sidebar__section">Upcoming</h3>
        {loading ? (
          <p className="events-sidebar__empty">Loading events...</p>
        ) : upcoming.length ? (
          <ul className="events-list">{upcoming.map(renderItem)}</ul>
        ) : (
          <p className="events-sidebar__empty">No Upcoming Events</p>
        )}
      </section>

      <CalendarEventModal
        isOpen={Boolean(activeEvent)}
        onClose={closeModal}
        onSave={onAddEvent}
        initialData={activeEvent}
      />
    </aside>
  );
}