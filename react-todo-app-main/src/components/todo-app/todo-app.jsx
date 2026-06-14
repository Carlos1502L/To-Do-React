import { Todo } from "./todo";
import { useTodo } from "./hooks/use-todo";
import { TodoControllers } from "./todo-controllers";
import styles from "./todo-app.module.css";

export function TodoApp() {
  const { task, setTask, addTodo, toggleTodo, editTodo, deleteTodo, todos, noTodos } = useTodo();

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Tareas Pendientes</h2>

      <TodoControllers task={task} addTodo={addTodo} setTask={setTask} />

      {noTodos && <p className={styles.empty}>No hay tareas</p>}
      {!noTodos && (
        <ul className={styles.list}>
          {todos.map((todo) => (
            <Todo key={todo.id} todo={todo} onToggle={toggleTodo} onEdit={editTodo} onDelete={deleteTodo} />
          ))}
        </ul>
      )}
    </div>
  );
}
