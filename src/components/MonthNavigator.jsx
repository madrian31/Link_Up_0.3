import "./MonthNavigator.css";

export default function MonthNavigator({ currentMonth, onMonthChange }) {
  const handlePreviousMonth = () => {
    const previousMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    onMonthChange(previousMonth);
  };

  const handleNextMonth = () => {
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    onMonthChange(nextMonth);
  };

  return (
    <div className="month-navigator">
      <button
        type="button"
        className="month-navigator__btn"
        onClick={handlePreviousMonth}
        aria-label="Previous month"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <span className="month-navigator__label">
        {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </span>

      <button
        type="button"
        className="month-navigator__btn"
        onClick={handleNextMonth}
        aria-label="Next month"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}