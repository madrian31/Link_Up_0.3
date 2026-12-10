import { useState } from "react";
import "./CalendarEventCategoryModal.css";

export default function CalendarEventCategoryModal({ onClose }) {
  const [newCategory, setNewCategory] = useState("");

  return (
    <div
      className="em-overlay ec-overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="em-modal ec-modal" role="dialog" aria-modal="true" aria-labelledby="ec-title">
        <div className="em-header">
          <h2 id="ec-title">Add category</h2>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="em-field">
            <label htmlFor="ec-name">Category name</label>
            <input
              id="ec-name"
              type="text"
              autoFocus
              placeholder="e.g. Seminar"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
          </div>

          <div className="em-actions">
            <div className="em-actions-right">
              <button type="button" className="em-btn em-btn-ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="em-btn em-btn-primary">
                Add category
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}