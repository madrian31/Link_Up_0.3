import "./MonthNavigator.css";

export default function MonthNavigator({ currentMonth, onMonthChange }) {
  const handlePreviousMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleToday = () => {
    const now = new Date();
    onMonthChange(new Date(now.getFullYear(), now.getMonth(), 1));
  };

  return (
    <div className="month-navigator-container">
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

        <button type="button" className="month-navigator__today" onClick={handleToday}>
          Today
        </button>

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

      <span className="month-navigator-container__title">
        {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </span>
    </div>
  );
}