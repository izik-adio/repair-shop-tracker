import { useLocalStorageState } from "../hooks/useLocalStorageState";

export default function JobDetail({ job, children }) {
  const [tasks, setTasks] = useLocalStorageState([], job.id);
  function handleSubmit(e) {
    e.preventDefault();
    setTasks([...tasks, e.target[0].value]);
    e.target[0].value = "";
  }
  return (
    <div>
      {/* back button */}
      {children}
      {/* task list */}
      <p>Todo</p>
      <div>
        {tasks.length == 0 ? (
          <p>Add Tasks for this repair</p>
        ) : (
          tasks.map((task) => {
            return <Task key={tasks.indexOf(task)} task={task} />;
          })
        )}
      </div>
      {/* add a task */}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="i'll ... " />
        <button type="submit">--{">"}</button>
      </form>
    </div>
  );
}

function Task({ task }) {
  return (
    <label>
      <input type="checkbox" />
      <span>{task}</span>
    </label>
  );
}
