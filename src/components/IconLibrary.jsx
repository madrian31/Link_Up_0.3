import "./IconLibrary.css";

const ICONS = [
  { name: "holiday", label: "Holiday", className: "bi bi-calendar-event" },
  { name: "celebration", label: "Celebration", className: "bi bi-balloon-fill" },
  { name: "birthday", label: "Birthday", className: "bi bi-cake2-fill" },
];

export default function IconLibrary({ value, onChange, only }) {
  const visibleIcons = only
    ? ICONS.filter((icon) => only.includes(icon.name))
    : ICONS;

  return (
    <div className="icon-library">
      {visibleIcons.map(({ name, label, className }) => (
        <button
          key={name}
          type="button"
          className={`icon-library-item ${value === className ? "is-selected" : ""}`}
          onClick={() => onChange(className)}
          title={label}
          aria-label={label}
          aria-pressed={value === className}
        >
          <i className={className} />
        </button>
      ))}
    </div>
  );
}