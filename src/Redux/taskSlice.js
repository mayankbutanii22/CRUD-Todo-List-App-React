import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};

const saveToLocalStorage = (state) => {
  localStorage.setItem("tasks", JSON.stringify(state));
};

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: loadFromLocalStorage(),
    search: "",
  },

  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
      saveToLocalStorage(state.tasks);
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      saveToLocalStorage(state.tasks);
    },

    updateTask: (state, action) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
      saveToLocalStorage(state.tasks);
    },

    toggleComplete: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
      saveToLocalStorage(state.tasks);
    },

    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
});

export const { addTask, deleteTask, updateTask, toggleComplete, setSearch } =
  taskSlice.actions;

export default taskSlice.reducer;
