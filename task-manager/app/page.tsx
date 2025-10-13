// // app/page.tsx
// "use client";
// import { useState, useEffect } from "react";

// type Task = { id: number; title: string; completed: boolean };

// export default function TaskManager() {
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [newTask, setNewTask] = useState("");

//   // Fetch tasks on load
//   useEffect(() => {
//     fetch("/api/tasks")
//       .then((res) => res.json())
//       .then((data) => setTasks(data));
//   }, []);

//   // Add new task
//   const addTask = async () => {
//     if (!newTask) return;
//     const res = await fetch("/api/tasks", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: newTask }),
//     });
//     const task = await res.json();
//     setTasks([...tasks, task]);
//     setNewTask("");
//   };

//   // Toggle completed
//   const toggleTask = async (id: number) => {
//     const res = await fetch("/api/tasks", {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ id }),
//     });
//     const updatedTask = await res.json();
//     setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
//   };

//   return (
//     <div style={{ padding: "2rem" }}>
//       <h1>Mini Task Manager</h1>

//       <input
//         type="text"
//         value={newTask}
//         onChange={(e) => setNewTask(e.target.value)}
//         placeholder="New task"
//       />
//       <button onClick={addTask} style={{ marginLeft: "0.5rem" }}>
//         Add Task
//       </button>

//       <ul>
//         {tasks.map((task) => (
//           <li
//             key={task.id}
//             onClick={() => toggleTask(task.id)}
//             style={{
//               cursor: "pointer",
//               textDecoration: task.completed ? "line-through" : "none",
//             }}
//           >
//             {task.title}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Load tasks
  useEffect(() => {
    fetch("/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  // Add task
  const addTask = async () => {
  if (!newTask) return;
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTask }),
  });
  const task = await res.json();
  setTasks([...tasks, task]); // FIXED LINE
  setNewTask("");
};


  return (
    <div style={{ padding: "2rem", border: "2px solid red" }}>
      <h1>Mini Task Manager</h1>
      <input
        type="text"
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
        placeholder="New task"
      />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}

