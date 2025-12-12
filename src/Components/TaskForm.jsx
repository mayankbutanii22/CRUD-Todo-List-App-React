import React, { useState} from "react";
import styles from "./TaskForm.module.css";
import { useDispatch } from "react-redux";
import { addTask, updateTask } from "../Redux/taskSlice";

const TaskForm = ({ editableTask, setEditableTask }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    address: "",
    email: "",
  });

  if (editableTask && formData.id !== editableTask.id) {
    setFormData({
      name: editableTask.name,
      age: editableTask.age,
      address: editableTask.address,
      email: editableTask.email,
      id: editableTask.id,
    });
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: editableTask ? editableTask.id : Date.now(),
      name: formData.name,
      age: formData.age,
      address: formData.address,
      email: formData.email,
    };

    editableTask
      ? dispatch(updateTask(newTask))
      : dispatch(addTask(newTask));

    setEditableTask(null);

    setFormData({
      name: "",
      age: "",
      address: "",
      email: "",
      id: null,
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>{editableTask ? "Update Task" : "Add Task"}</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="age"
        placeholder="Enter Age"
        value={formData.age}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="address"
        placeholder="Enter Address"
        value={formData.address}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {editableTask ? "Save Changes" : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;




