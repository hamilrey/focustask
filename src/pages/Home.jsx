import { useState, useEffect } from "react";


function Home() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      text: task,
      completed: false,
      date: date,
      editing: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTask("");
    setDate("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    const filtered = tasks.filter((_, i) => i !== index);
    setTasks(filtered);
  };

  const toggleEdit = (index) => {
    const updated = [...tasks];
    updated[index].editing = !updated[index].editing;
    setTasks(updated);
  };

  const updateTaskText = (index, newText) => {
    const updated = [...tasks];
    updated[index].text = newText;
    setTasks(updated);
  };

  return (
    <div className="container">
      <h1>FocusTask 🚀</h1>

      <div className="card">
        <h2>Mis tareas</h2>


        <input
          type="text"
          placeholder="Escribe una tarea..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="input"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="input"
        />

        <button onClick={handleAddTask} className="button">
          Agregar
        </button>

        <ul>
          {tasks.map((tarea, index) => (
            <li key={index} className="task">
              <div>
                {tarea.editing ? (
                  <input
                    type="text"
                    value={tarea.text}
                    onChange={(e) =>
                      updateTaskText(index, e.target.value)
                    }
                    onBlur={() => toggleEdit(index)}
                    autoFocus
                  />
                ) : (
                  <span
                    onClick={() => toggleTask(index)}
                    className={tarea.completed ? "completed" : ""}
                  >
                    {tarea.text}
                  </span>
                )}

                <p className="date">{tarea.date}</p>
              </div>

              <div>
                <button onClick={() => toggleEdit(index)}>✏️</button>
                <button onClick={() => deleteTask(index)}>❌</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Home;