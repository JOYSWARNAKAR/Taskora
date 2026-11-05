import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { UserButton } from "@clerk/react";
import { useAuth } from "../../contexts/useAuth";
import { taskService } from "../../services/taskService";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorMessage from "../Common/ErrorMessage";
import { TASK_STATUS } from "../../utils/constants";
import "./Tasks.css";

const FILTERS = [
  { key: "all", label: "All tasks" },
  { key: TASK_STATUS.PENDING, label: "To do" },
  { key: TASK_STATUS.IN_PROGRESS, label: "In progress" },
  { key: TASK_STATUS.COMPLETED, label: "Completed" },
];

const localDateKey = (value = new Date()) => {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  const date = new Date(value);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const formatError = (error, message) =>
  error instanceof Error && error.message
    ? `${message} (${error.message})`
    : message;

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("dueDate");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const { user, getToken } = useAuth();

  useEffect(() => {
    let active = true;
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const token = await getToken();
        if (!token) throw new Error("Your session has expired. Please sign in again.");
        const tasksData = await taskService.getTasks(token);
        if (active) setTasks(tasksData);
      } catch (error) {
        if (active) {
          setError(formatError(error, "We couldn't load your tasks. Please try again."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchTasks();
    return () => {
      active = false;
    };
  }, [getToken]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const notify = (message) => setToast(message);

  const handleCreateTask = async (taskData) => {
    try {
      const token = await getToken();
      if (!token) throw new Error("Your session has expired. Please sign in again.");
      const newTask = await taskService.createTask(taskData, token);
      setTasks((current) => [...current, newTask]);
      setShowForm(false);
      setError("");
      notify("Task created");
    } catch (error) {
      setError(formatError(error, "Failed to create task. Please try again."));
    }
  };

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      const token = await getToken();
      if (!token) throw new Error("Your session has expired. Please sign in again.");
      const updatedTask = await taskService.updateTask(taskId, taskData, token);
      setTasks((current) =>
        current.map((task) => (task._id || task.id) === taskId ? updatedTask : task)
      );
      setEditingTask(null);
      setError("");
      notify("Task updated");
    } catch (error) {
      setError(formatError(error, "Failed to update task. Please try again."));
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const token = await getToken();
      if (!token) throw new Error("Your session has expired. Please sign in again.");
      await taskService.deleteTask(taskId, token);
      setTasks((current) => current.filter((task) => (task._id || task.id) !== taskId));
      setError("");
      notify("Task deleted");
    } catch (error) {
      setError(formatError(error, "Failed to delete task. Please try again."));
    }
  };

  const handleToggleComplete = async (taskId) => {
    try {
      const token = await getToken();
      if (!token) throw new Error("Your session has expired. Please sign in again.");
      const updatedTask = await taskService.toggleTaskComplete(taskId, token);
      setTasks((current) =>
        current.map((task) => (task._id || task.id) === taskId ? updatedTask : task)
      );
      setError("");
      notify(updatedTask.status === TASK_STATUS.COMPLETED ? "Nice work — task completed" : "Task reopened");
    } catch (error) {
      setError(formatError(error, "Failed to update task status. Please try again."));
    }
  };

  const filterCounts = useMemo(() => ({
    all: tasks.length,
    [TASK_STATUS.PENDING]: tasks.filter((task) => task.status === TASK_STATUS.PENDING).length,
    [TASK_STATUS.IN_PROGRESS]: tasks.filter((task) => task.status === TASK_STATUS.IN_PROGRESS).length,
    [TASK_STATUS.COMPLETED]: tasks.filter((task) => task.status === TASK_STATUS.COMPLETED).length,
  }), [tasks]);

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks
      .filter((task) => activeFilter === "all" || task.status === activeFilter)
      .filter((task) => !query || `${task.title} ${task.description || ""}`.toLowerCase().includes(query))
      .sort((a, b) => {
        if (sortBy === "title") return a.title.localeCompare(b.title);
        if (sortBy === "priority") {
          const rank = { high: 0, medium: 1, low: 2 };
          return (rank[a.priority] ?? 3) - (rank[b.priority] ?? 3);
        }
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
  }, [tasks, activeFilter, search, sortBy]);

  const completedCount = filterCounts[TASK_STATUS.COMPLETED];
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;
  const todayKey = localDateKey();
  const todayTasks = tasks.filter((task) => task.dueDate && localDateKey(task.dueDate) === todayKey);
  const upcomingTasks = tasks
    .filter((task) => task.dueDate && task.status !== TASK_STATUS.COMPLETED && localDateKey(task.dueDate) >= todayKey)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 4);
  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";

  if (loading) return <div className="dashboard-loading"><LoadingSpinner /></div>;

  return (
    <div className="dashboard-shell">
      {menuOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`dashboard-sidebar ${menuOpen ? "is-open" : ""}`}>
        <Link to="/" className="dashboard-brand" aria-label="Taskora home">
          <span className="brand-mark">t</span>
          <span>taskora<span className="brand-period">.</span></span>
        </Link>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <a className="sidebar-link active" href="#overview" onClick={() => setMenuOpen(false)}>
            <span className="sidebar-icon">◫</span> Overview
          </a>
          <a className="sidebar-link" href="#your-tasks" onClick={() => setMenuOpen(false)}>
            <span className="sidebar-icon">☷</span> My tasks
            <span className="sidebar-count">{tasks.length}</span>
          </a>
          <Link className="sidebar-link" to="/docs" onClick={() => setMenuOpen(false)}>
            <span className="sidebar-icon">⌘</span> Help &amp; guide
          </Link>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <UserButton
              appearance={{
                variables: {
                  colorPrimary: "#e6a45b",
                  colorBackground: "#141414",
                  colorText: "#f5f5f5",
                  colorTextSecondary: "#99958f",
                  borderRadius: "10px",
                },
                elements: {
                  userButtonPopoverCard: "taskora-profile-popover",
                  userButtonPopoverMain: "taskora-profile-main",
                  userButtonPopoverActionButton: "taskora-profile-action",
                  userButtonPopoverActionButtonText: "taskora-profile-action-text",
                  userButtonPopoverActionButtonIcon: "taskora-profile-action-icon",
                  userButtonPopoverFooter: "taskora-profile-footer",
                  userPreviewMainIdentifier: "taskora-profile-primary",
                  userPreviewSecondaryIdentifier: "taskora-profile-secondary",
                },
              }}
            />
            <div className="profile-copy">
              <strong>{user?.name || "Your account"}</strong>
              <span>{user?.email || "Personal workspace"}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <button className="mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation">☰</button>
          <div className="topbar-context"><span>Workspace</span><span className="context-divider">/</span><strong>Overview</strong></div>
          <div className="topbar-date">{new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}</div>
        </header>

        <div className="dashboard-content" id="overview">
          <section className="dashboard-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL WORKSPACE</div>
              <h1>Good day, {firstName}<span className="heading-period">.</span></h1>
              <p>A little progress each day adds up to big results.</p>
            </div>
            <button className="btn btn-primary add-task-button" onClick={() => { setEditingTask(null); setShowForm(true); }}>
              <span aria-hidden="true">＋</span> New task
            </button>
          </section>

          {error && <ErrorMessage message={error} onClose={() => setError("")} />}

          <section className="overview-grid" aria-label="Task overview">
            <article className="overview-card">
              <div className="overview-card-top"><span>All tasks</span><span className="overview-icon">◫</span></div>
              <strong className="overview-value">{tasks.length}</strong>
              <span className="overview-caption">Across your workspace</span>
            </article>
            <article className="overview-card">
              <div className="overview-card-top"><span>In progress</span><span className="overview-icon">◷</span></div>
              <strong className="overview-value">{filterCounts[TASK_STATUS.IN_PROGRESS]}</strong>
              <span className="overview-caption">Keep the momentum</span>
            </article>
            <article className="overview-card">
              <div className="overview-card-top"><span>Completed</span><span className="overview-icon">✓</span></div>
              <strong className="overview-value">{completedCount}</strong>
              <span className="overview-caption">One step at a time</span>
            </article>
            <article className="overview-card progress-card">
              <div className="overview-card-top"><span>Overall progress</span><span className="overview-percent">{progress}%</span></div>
              <div className="progress-track" role="progressbar" aria-label="Task completion" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
                <span style={{ width: `${progress}%` }} />
              </div>
              <span className="overview-caption">{completedCount} of {tasks.length} tasks completed</span>
            </article>
          </section>

          <div className="dashboard-columns">
            <section className="task-panel" id="your-tasks">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">STAY ON TRACK</span>
                  <h2>Your tasks <span className="heading-count">{tasks.length}</span></h2>
                </div>
              </div>
              <div className="task-controls">
                <div className="task-filters" role="tablist" aria-label="Filter tasks">
                  {FILTERS.map(({ key, label }) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={activeFilter === key}
                      className={`task-filter ${activeFilter === key ? "active" : ""}`}
                      onClick={() => setActiveFilter(key)}
                    >
                      {label}<span>{filterCounts[key]}</span>
                    </button>
                  ))}
                </div>
                <div className="task-tools">
                  <label className="search-field">
                    <span aria-hidden="true">⌕</span>
                    <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks" aria-label="Search tasks" />
                  </label>
                  <label className="sort-field">
                    <span className="sr-only">Sort tasks</span>
                    <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort tasks">
                      <option value="dueDate">Due date</option>
                      <option value="priority">Priority</option>
                      <option value="title">Title</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="tasks-list">
                {filteredTasks.length === 0 ? (
                  <div className="no-tasks">
                    <div className="empty-mark">✓</div>
                    <h3>{tasks.length === 0 ? "A clear space to start" : search ? "No matching tasks" : "Nothing here right now"}</h3>
                    <p>{tasks.length === 0 ? "Add a task to turn your plans into progress." : search ? "Try another search or adjust your filters." : "Choose another status filter to see more tasks."}</p>
                    {tasks.length === 0 && <button className="btn btn-primary" onClick={() => setShowForm(true)}>Create your first task</button>}
                  </div>
                ) : filteredTasks.map((task) => (
                  <TaskItem
                    key={task._id || task.id}
                    task={task}
                    onEdit={() => { setEditingTask(task); setShowForm(false); }}
                    onDelete={() => handleDeleteTask(task._id || task.id)}
                    onToggleComplete={() => handleToggleComplete(task._id || task.id)}
                  />
                ))}
              </div>
            </section>

            <aside className="dashboard-rail">
              <section className="rail-card today-card">
                <div className="rail-heading">
                  <div><span className="section-kicker">MAKE IT COUNT</span><h2>Today</h2></div>
                  <span className="rail-count">{todayTasks.length}</span>
                </div>
                {todayTasks.length ? (
                  <ul className="focus-list">
                    {todayTasks.slice(0, 4).map((task) => (
                      <li key={task._id || task.id}>
                        <span className={`focus-dot ${task.status === TASK_STATUS.COMPLETED ? "is-done" : ""}`} />
                        <span className={task.status === TASK_STATUS.COMPLETED ? "focus-done" : ""}>{task.title}</span>
                      </li>
                    ))}
                    {todayTasks.length > 4 && <li className="focus-more">+{todayTasks.length - 4} more today</li>}
                  </ul>
                ) : <p className="rail-empty">No tasks due today. Enjoy the breathing room.</p>}
              </section>

              <section className="rail-card upcoming-card">
                <div className="rail-heading">
                  <div><span className="section-kicker">COMING UP</span><h2>Upcoming</h2></div>
                  <span className="calendar-mark">▦</span>
                </div>
                {upcomingTasks.length ? (
                  <ul className="upcoming-list">
                    {upcomingTasks.map((task) => (
                      <li key={task._id || task.id}>
                        <span className="upcoming-date">{new Date(`${String(task.dueDate).slice(0, 10)}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                        <span className="upcoming-title">{task.title}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="rail-empty">Your upcoming deadlines will show up here.</p>}
              </section>

              <div className="focus-note"><span>✦</span><p>Focus on what matters. The rest can wait.</p></div>
            </aside>
          </div>
        </div>
      </main>

      {(showForm || editingTask) && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask
            ? (data) => handleUpdateTask(editingTask._id || editingTask.id, data)
            : handleCreateTask}
          onCancel={() => { setShowForm(false); setEditingTask(null); }}
        />
      )}
      {toast && <div className="toast-message" role="status">{toast}</div>}
    </div>
  );
}

export default TaskList;
