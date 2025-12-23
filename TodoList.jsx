import { Link } from "react-router-dom";
import { useTodos } from "../context/TodoContext";
import "./TodoList.css";
import "./Page.css";

const TodoList = () => {
  const { todos, deleteTodo } = useTodos();

  return (
  <div className="page">
    <div className="todo-wrapper">
      <div className="header">
        <h2>All Tasks</h2>
        <Link to="/add" className="primary-btn">+ Add New</Link>
      </div>

      {todos.map(todo => (
        <div key={todo.id} className="todo-card">
          <div className="todo-content">
            <h3>{todo.title}</h3>
            <p>{todo.description}</p>
          </div>

          <div className="actions">
            <Link to={`/edit/${todo.id}`}>✏️</Link>
            <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}

export default TodoList;
