import React from "react";
import { TASK_STATUS } from "../../utils/constants";
import "./Tasks.css";

function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  const isComplete = task.status === TASK_STATUS.COMPLETED;
  const statusLabel = task.status?.replace("_", " ") || "pending";
  const dueDate = task.dueDate
    ? new Date(`${String(task.dueDate).slice(0, 10)}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    : null;

  return (
    <article className={`task-row ${isComplete ? "is-complete" : ""}`}>
      <button
        className={`task-check ${isComplete ? "checked" : ""}`}
        type="button"
        onClick={onToggleComplete}
        aria-label={isComplete ? `Reopen ${task.title}` : `Complete ${task.title}`}
        aria-pressed={isComplete}
      >
        {isComplete && <span aria-hidden="true">✓</span>}
      </button>
      <div className="task-row-content">
        <div className="task-row-title-line">
          <h3 className="task-title">{task.title}</h3>
          <span className={`priority-indicator priority-${task.priority || "medium"}`}>
            <span />{task.priority || "medium"}
          </span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-row-meta">
          <span className={`status-badge status-${task.status || TASK_STATUS.PENDING}`}>{statusLabel}</span>
          {dueDate && <span className="due-date"><span aria-hidden="true">◷</span> {dueDate}</span>}
        </div>
      </div>
      <div className="task-actions">
        <button type="button" className="task-action" onClick={onEdit} aria-label={`Edit ${task.title}`}>Edit</button>
        <button type="button" className="task-action delete-action" onClick={onDelete} aria-label={`Delete ${task.title}`}>Delete</button>
      </div>
    </article>
  );
}

export default TaskItem;
