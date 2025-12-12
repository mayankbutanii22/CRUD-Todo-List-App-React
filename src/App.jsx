import React, { useState } from "react";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import SearchBar from "./Components/SearchBar";
import styles from "./App.module.css";

const App = () => {
  const [editableTask, setEditableTask] = useState(null);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>CRUD Application With Local Storage</h1>

      <SearchBar />
      <TaskForm editableTask={editableTask} setEditableTask={setEditableTask} />
      <TaskList setEditableTask={setEditableTask} />
    </div>
  );
};

export default App;

