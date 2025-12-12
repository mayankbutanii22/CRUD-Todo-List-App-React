import React from "react";
import styles from "./TaskList.module.css";
import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";

const TaskList = ({ setEditableTask }) => {
  const { tasks, search } = useSelector((state) => state.tasks);

  const filtered = tasks.filter((t) => {
    const s = search.toLowerCase();

    return (
      t.name?.toLowerCase().includes(s) ||
      t.age?.toLowerCase?.().includes(s) ||   
      t.address?.toLowerCase().includes(s) ||
      t.email?.toLowerCase().includes(s)
    );
  });

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Address</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              setEditableTask={setEditableTask}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;



