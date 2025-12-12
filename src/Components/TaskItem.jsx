import React from "react";
import styles from "./TaskItem.module.css";
import { useDispatch } from "react-redux";
import { deleteTask } from "../Redux/taskSlice";

const TaskItem = ({ task, setEditableTask }) => {
  const dispatch = useDispatch();

  return (
    <tr className={styles.row}>
      <td>{task.name}</td>
      <td>{task.age}</td>
      <td>{task.address}</td>
      <td>{task.email}</td>

      <td className={styles.actions}>
        <button className={styles.edit} onClick={() => setEditableTask(task)}>
          Edit
        </button>

        <button
          className={styles.delete}
          onClick={() => dispatch(deleteTask(task.id))}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default TaskItem;
