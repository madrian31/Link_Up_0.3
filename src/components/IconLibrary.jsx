import "./IconLibrary.css";

const ICONS = [
  { name: "holiday", label: "Holiday", className: "bi bi-sun" },
  { name: "christmas", label: "Christmas", className: "bi bi-tree" },
  { name: "national", label: "National holiday", className: "bi bi-flag" },
  { name: "celebration", label: "Celebration", className: "bi bi-balloon" },
  { name: "gift", label: "Gift", className: "bi bi-gift" },
  { name: "birthday", label: "Birthday", className: "bi bi-cake2" },
  { name: "church", label: "Church", className: "fa-solid fa-church" },
  { name: "worship", label: "Worship", className: "fa-solid fa-hands-praying" },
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