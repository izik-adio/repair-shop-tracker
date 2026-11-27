import { useState } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

export default function JobDetail({ job, children }) {
  const [tasks, setTasks] = useLocalStorageState([], job.id);
  const [taskText, setTaskText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newTask = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `task-${Date.now()}`,
      text: trimmed,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTaskText("");
  }

  function handleToggleTask(taskId) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    );
  }

  return (
    <div>
      {/* back button */}
      {children}
      {/* task list */}
      <p>Todo</p>
      <div>
        {tasks.length === 0 ? (
          <p>Add Tasks for this repair</p>
        ) : (
          tasks.map((task) => (
            <Task
              key={task.id}
              task={task}
              onToggle={() => handleToggleTask(task.id)}
            />
          ))
        )}
      </div>
      {/* add a task */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="i'll ... "
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <button type="submit">--{">"}</button>
      </form>
    </div>
  );
}

function Task({ task, onToggle }) {
  return (
    <label>
      <input type="checkbox" checked={task.done} onChange={onToggle} />
      <span>{task.text}</span>
    </label>
  );
}
