import { useEffect, useRef, useState } from "react";
import "./CalendarEventModal.css";
import useAddEvents, {
  useUpdateEvent,
  useDeleteEvent, 
} from "../../hooks/useCalendar";

import CalendarEventCategoryModal from "./CalendarEventCategoryModal";

const DEFAULT_CATEGORIES = ["Meeting", "Training", "Holiday", "Deadline", "Other"];

const emptyForm = (date = "") => ({
  name: "",
  date,
  category: "",
  location: "",
  budget: "",
  startTime: "",
  endTime: "",
});

export default function CalendarEventModal({
  isOpen,
  onClose,
  onSave,
  onDelete, 
  initialData = null,
  defaultDate = "",
  categories = DEFAULT_CATEGORIES,
}) {
  const [form, setForm] = useState(emptyForm(defaultDate));
  const [errors, setErrors] = useState({});
  const [confirmingDelete, setConfirmingDelete] = useState(false); 
  const nameRef = useRef(null);
  const isEdit = Boolean(initialData);

  const [handleAddCategory, setAddCategory] = useState(false);

  const { handleAddEvent, saving: adding, error: addError } = useAddEvents();
  const { handleUpdateEvent, saving: updating, error: updateError } = useUpdateEvent();
  const { handleDeleteEvent, deleting, error: deleteError } = useDeleteEvent(); 

  const saving = adding || updating;
  const busy = saving || deleting;
  const error = addError || updateError || deleteError;

  // Reset form whenever the modal opens
  useEffect(() => {
    if (!isOpen) return;
    const reset = setTimeout(() => {
      setForm(initialData ? { ...emptyForm(), ...initialData } : emptyForm(defaultDate));
      setErrors({});
      setConfirmingDelete(false);
      setAddCategory(false);
      nameRef.current?.focus();
    }, 0);
    return () => clearTimeout(reset);
  }, [isOpen, initialData, defaultDate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (handleAddCategory) setAddCategory(false);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose, handleAddCategory]);

  if (!isOpen) return null;

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Enter an event name.";
    if (!form.date) er.date = "Pick a date.";
    if (!form.category) er.category = "Choose a category.";
    if (!form.location.trim()) er.location = "Enter a location.";
    if (!form.startTime) er.startTime = "Set a start time.";
    if (!form.endTime) er.endTime = "Set an end time.";
    if (form.startTime && form.endTime && form.endTime <= form.startTime) {
      er.endTime = "End time must be after start time.";
    }
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const { id, _date, _key, createdAt, updatedAt, ...rest } = form;

      const payload = {
        ...rest,
        name: rest.name.trim(),
        location: rest.location.trim(),
        budget: String(rest.budget ?? "").trim(),
      };

      if (isEdit) {
        await handleUpdateEvent(initialData.id, payload);
      } else {
        await handleAddEvent(payload);
      }

      onSave?.(payload);
      alert(isEdit ? "Event updated successfully!" : "Event added successfully!");
      onClose();
    } catch (err) {
      console.error("Error saving calendar event:", err);
    }
  };

  const handleDelete = async () => {
    try {
      await handleDeleteEvent(initialData.id);
      onDelete?.(initialData.id);
      alert("Event deleted successfully!");
      onClose();
    } catch (err) {
      console.error("Error deleting calendar event:", err);
      setConfirmingDelete(false);
    }
  };

  return (
    <div
      className="em-overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="em-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="em-title"
      >
        <div className="em-header">
          <h2 id="em-title">{isEdit ? "Edit event" : "Add event"}</h2>
          <button
            type="button"
            className="em-close"
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="em-field">
            <label htmlFor="em-name">Event name</label>
            <input
              id="em-name"
              ref={nameRef}
              type="text"
              placeholder="e.g. Team meeting"
              value={form.name}
              onChange={update("name")}
              className={errors.name ? "has-error" : ""}
            />
            {errors.name && <p className="em-error">{errors.name}</p>}
          </div>

          <div className="em-row">
            <div className="em-field">
              <label htmlFor="em-date">Date</label>
              <input
                id="em-date"
                type="date"
                value={form.date}
                onChange={update("date")}
                className={errors.date ? "has-error" : ""}
              />
              {errors.date && <p className="em-error">{errors.date}</p>}
            </div>

            <div className="em-field">
              <div className="em-label-row">
                <label htmlFor="em-category">Category</label>
                <button
                  type="button"
                  className="em-link-btn"
                  onClick={() => setAddCategory(true)}
                >
                  + New
                </button>
              </div>
              <select
                id="em-category"
                value={form.category}
                onChange={update("category")}
                className={errors.category ? "has-error" : ""}
              >
                <option value="" disabled>
                  Select category
                </option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.category && <p className="em-error">{errors.category}</p>}
            </div>
          </div>

          <div className="em-row">
            <div className="em-field">
              <label htmlFor="em-start">Start time</label>
              <input
                id="em-start"
                type="time"
                value={form.startTime}
                onChange={update("startTime")}
                className={errors.startTime ? "has-error" : ""}
              />
              {errors.startTime && <p className="em-error">{errors.startTime}</p>}
            </div>

            <div className="em-field">
              <label htmlFor="em-end">End time</label>
              <input
                id="em-end"
                type="time"
                value={form.endTime}
                onChange={update("endTime")}
                className={errors.endTime ? "has-error" : ""}
              />
              {errors.endTime && <p className="em-error">{errors.endTime}</p>}
            </div>
          </div>

          <div className="em-row">
            <div className="em-field">
              <label htmlFor="em-location">Location</label>
              <input
                id="em-location"
                type="text"
                placeholder="e.g. Conference Room A"
                value={form.location}
                onChange={update("location")}
                className={errors.location ? "has-error" : ""}
              />
              {errors.location && <p className="em-error">{errors.location}</p>}
            </div>

            <div className="em-field">
              <label htmlFor="em-budget">Budget (₱)</label>
              <input
                id="em-budget"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                placeholder="0.00"
                value={form.budget}
                onChange={update("budget")}
                className={errors.budget ? "has-error" : ""}
              />
              {errors.budget && <p className="em-error">{errors.budget}</p>}
            </div>
          </div>

          {error && <p className="em-error">Error: {error.message}</p>}

          {confirmingDelete ? (
            <div className="em-actions em-actions-confirm">
              <p className="em-confirm-text">
                Delete “{form.name || "this event"}”? This can’t be undone.
              </p>
              <div className="em-actions-right">
                <button
                  type="button"
                  className="em-btn em-btn-ghost"
                  onClick={() => setConfirmingDelete(false)}
                  disabled={deleting}
                >
                  Keep
                </button>
                <button
                  type="button"
                  className="em-btn em-btn-danger"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? "Deleting..." : "Yes, delete"}
                </button>
              </div>
            </div>
          ) : (
            <div className="em-actions">
              {isEdit && (
                <button
                  type="button"
                  className="em-btn em-btn-danger-ghost"
                  onClick={() => setConfirmingDelete(true)}
                  disabled={busy}
                >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8h5.8l.6-8M6.8 7v3.5M9.2 7v3.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Delete event
                </button>
              )}

              <div className="em-actions-right">
                <button
                  type="button"
                  className="em-btn em-btn-ghost"
                  onClick={onClose}
                  disabled={busy}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="em-btn em-btn-primary"
                  disabled={busy}
                >
                  {saving ? "Saving..." : isEdit ? "Save changes" : "Add event"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
      {handleAddCategory && (
      <CalendarEventCategoryModal onClose={() => setAddCategory(false)} />
    )}
    </div>
  );
}