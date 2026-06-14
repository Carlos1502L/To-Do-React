import { useState } from "react";
import styles from "./todo-app.module.css";

export function Todo({ todo, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const handleSave = () => {
    onEdit(todo.id, draft);
    setEditing(false);
  };

  const handleCancel = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  if (editing) {
    return (
      <li className={styles.item}>
        <input
          className={styles.editInput}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") handleCancel();
          }}
          autoFocus
        />
        <button className={styles.saveBtn} onClick={handleSave}>Guardar</button>
      </li>
    );
  }

  return (
    <li className={`${styles.item} ${todo.complete ? styles.completed : ""}`}>
      <label className={styles.label}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={todo.complete}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.complete ? styles.done : ""}>{todo.text}</span>
      </label>
      <div className={styles.actions}>
        <button className={styles.editBtn} onClick={() => setEditing(true)}>
          ✎
        </button>
        <button className={styles.deleteBtn} onClick={() => onDelete(todo.id)}>
          ✕
        </button>
      </div>
    </li>
  );
}
