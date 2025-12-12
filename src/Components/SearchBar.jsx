import React from "react";
import styles from "./SearchBar.module.css";
import { useDispatch } from "react-redux";
import { setSearch } from "../Redux/taskSlice";

const SearchBar = () => {
  const dispatch = useDispatch();

  return (
    <input
      type="text"
      className={styles.search}
      placeholder="Search tasks..."
      onChange={(e) => dispatch(setSearch(e.target.value))}
    />
  );
};

export default SearchBar;
