import { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const isSame = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type CalendarViewProps = {
  onSelect?: (date: Date) => void;
  markedDates?: string[];
  onEventsChanged?: () => void | Promise<void>;
};

export default function CalendarView({ onSelect, markedDates = [] }: CalendarViewProps) {
  const today = new Date();
  const [selected, setSelected] = useState(today);
  const [view, setView] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const start = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay());
  const cells = Array.from({ length: 42 }, (_, i) =>
    new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
  );

  const pick = (d: Date) => {
    setSelected(d);
    if (d.getMonth() !== view.getMonth()) {
      setView(new Date(d.getFullYear(), d.getMonth(), 1));
    }
    onSelect?.(d);
  };

  return (
    <section className="cal" aria-label="Calendar">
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
            isSame(d, selected) && "sel",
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
    </section>
  );
}