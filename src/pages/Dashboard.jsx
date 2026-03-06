import { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Navbar from "../components/Navbar.jsx";
import StatsCard from "../components/StatsCard.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskForm from "../components/TaskForm.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { createTask, deleteTask, getTasks, updateTask } from "../services/api.js";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await getTasks();
      setTasks(response?.data || []);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to load tasks.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const stats = useMemo(() => {
    const pending = tasks.filter((task) => task.status !== "completed").length;
    const completed = tasks.filter(
      (task) => task.status === "completed"
    ).length;
    return { pending, completed };
  }, [tasks]);

  const handleCreateClick = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to delete task.";
      setError(message);
    }
  };

  const handleSubmitTask = async (taskData) => {
    try {
      if (taskData.id) {
        const response = await updateTask(taskData.id, taskData);
        const updated = response?.data;
        setTasks((current) =>
          current.map((task) => (task.id === updated.id ? updated : task))
        );
      } else {
        const response = await createTask(taskData);
        const created = response?.data;
        setTasks((current) => [created, ...current]);
      }
      setIsModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to save task.";
      setError(message);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-neutral-50">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
            <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  Dashboard
                </p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                  Good to see you here.
                </h1>
                <p className="mt-1 text-sm text-neutral-600">
                  Track tasks, update statuses, and keep work moving.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCreateClick}
                className="inline-flex items-center justify-center rounded-full border border-black bg-black px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white hover:text-black"
              >
                Create Task
              </button>
            </header>

            <section className="grid gap-3 sm:grid-cols-2">
              <StatsCard label="Tasks Pending" value={stats.pending} />
              <StatsCard label="Tasks Completed" value={stats.completed} />
            </section>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

            <section className="mt-4 rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold tracking-tight">
                  Tasks
                </h2>
                <button
                  type="button"
                  onClick={loadTasks}
                  className="text-[11px] font-medium uppercase tracking-wide text-neutral-500 underline-offset-4 hover:underline"
                >
                  Refresh
                </button>
              </div>

              {isLoading ? (
                <LoadingSpinner />
              ) : tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center text-sm text-neutral-500">
                  <p>No tasks yet.</p>
                  <button
                    type="button"
                    onClick={handleCreateClick}
                    className="mt-3 rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-neutral-700 hover:border-black hover:text-black"
                  >
                    Create your first task
                  </button>
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEditClick}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      {isModalOpen && (
        <TaskForm
          initialTask={editingTask}
          onSubmit={handleSubmitTask}
          onClose={() => {
            setIsModalOpen(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}

