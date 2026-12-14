import { useState } from "react";
import "./CalendarEventCategoryModal.css";
import IconLibrary from "../IconLibrary"; 
import useAddCategory from "../../hooks/useCategory";

export default function CalendarEventCategoryModal({ onClose }) {
  const [newCategory, setNewCategory] = useState("");
  const [iconClass, setIconClass] = useState("bi bi-sun");
  const { handleAddCategory, saving, error } = useAddCategory();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = newCategory.trim();
    if (!name) return;

    try {
      await handleAddCategory({ name, iconClass });
      onClose();
    } catch {
      // The hook exposes the error for display in the modal.
    }
  };

  return (
    <div
      className="em-overlay ec-overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="em-modal ec-modal" role="dialog" aria-modal="true" aria-labelledby="ec-title">
        <div className="em-header">
          <h2 id="ec-title">Add category</h2>
        </div>

        <form onSubmit={handleSubmit}>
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

          <div className="em-field">
            <label>Icon</label>
            <IconLibrary value={iconClass} onChange={setIconClass} 
            // only={["birthday", "celebration"]} 
            />
          </div>

          <div className="em-actions">
            <div className="em-actions-right">
              <button type="button" className="em-btn em-btn-ghost" onClick={onClose}>
                Cancel
              </button>
              {error && <span className="em-error">{error.message}</span>}
              <button type="submit" className="em-btn em-btn-primary" disabled={saving}>
                {saving ? "Adding..." : "Add category"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}