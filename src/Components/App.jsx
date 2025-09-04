import React, { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import styles from "./App.module.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [filterCompleted, setFilterCompleted] = useState("all");

  return (
    <div className={styles.appWrap}>
      <header className={styles.header}>
        <h1>CRUD Application With Local Storage</h1>
      </header>

      <main className={styles.container}>
        {/* Add Person Form - Full width */}
        <section className={styles.formSection}>
          <TodoForm />
        </section>

        {/* People Table - Full width */}
        <section className={styles.tableSection}>
          <TodoList search={search} filter={filterCompleted} />
        </section>
      </main>
    </div>
  );
}

