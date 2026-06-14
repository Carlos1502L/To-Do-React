import styles from "./todo-app.module.css";

export function TodoControllers({ task, setTask, addTodo }) {
  return (
    <div className={styles.controllers}>
      <input
        className={styles.input}
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Escribe tu tarea..."
      />
      <button className={styles.addBtn} onClick={addTodo}>Agregar</button>
    </div>
  );
}
