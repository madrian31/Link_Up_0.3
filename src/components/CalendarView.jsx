import { useState } from "react";
import "./CalendarView.css";
import MonthNavigator from "./MonthNavigator";
import EventModal from "./EventModal";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const isSame = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function CalendarView({ onSelect, markedDates = [] }) {
  const today = new Date();
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [view, setView] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const start = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay());
  const cells = Array.from({ length: 42 }, (_, i) =>
    new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
  );

  const pick = (d) => {
    setSelected(d);
    if (d.getMonth() !== view.getMonth()) {
      setView(new Date(d.getFullYear(), d.getMonth(), 1));
    }
    onSelect?.(d);
  };

  const openNewEvent = () => {
    setSelectedDate(toKey(selected || today));
    setModalOpen(true);
  }

  return (
    <section className="cal" aria-label="Calendar">
      
      <div className="cal-header">
        <MonthNavigator currentMonth={view} onMonthChange={setView} />
          <button
              type="button"
              className="new-event-btn"
              onClick={() => openNewEvent()}
            >
              + New Event
          </button>
      </div>

      <div className="cal-grid">
        {DAYS.map((d) => (
          <div key={d} className="cal-dow">{d}</div>
        ))}
      </div>

      <div className="cal-grid">
        {cells.map((d) => {
          const cls = [
            "cal-day",
            d.getMonth() !== view.getMonth() && "out",
            isSame(d, today) && "today",
            selected && isSame(d, selected) && "sel",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button key={d.toISOString()} className={cls} onClick={() => pick(d)}>
              {d.getDate()}
              {markedDates.includes(toKey(d)) && <i className="cal-dot" />}
            </button>
          );
        })}
      </div>

      <EventModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultDate={selectedDate}
        onSave={(event) => {
          // { name, date, category, startTime, endTime }
          console.log(event);
          setModalOpen(false);
        }}
      />

    </section>
  );
}