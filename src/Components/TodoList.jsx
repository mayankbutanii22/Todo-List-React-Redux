import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTodo, setEditing } from "../Redux/todosSlice";
import styles from "./TodoList.module.css";

export default function TodoList({ search = "", filter = "all" }) {
  const items = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const filtered = items
    .filter((t) => {
      if (filter === "active" && t.completed) return false;
      if (filter === "completed" && !t.completed) return false;
      if (search) {
        const s = search.toLowerCase();
        return (
          t.name.toLowerCase().includes(s) || t.email.toLowerCase().includes(s)
        );
      }
      return true;
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  if (filtered.length === 0) {
    return <div className={styles.empty}>No people found — add someone.</div>;
  }

  return (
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
        {filtered.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>{item.age}</td>
            <td>{item.address}</td>
            <td>{item.email}</td>
            <td>
              <button
                className={styles.editBtn}
                onClick={() => dispatch(setEditing(item.id))}
              >
                Edit
              </button>
              <button
                className={styles.deleteBtn}
                onClick={() => dispatch(deleteTodo(item.id))}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


