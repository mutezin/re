import { useParams, useNavigate } from "react-router-dom";
import { useTodos } from "../context/TodoContext";
import { useState } from "react";
import "./Form.css";
import "./Page.css";

const EditTodo = () => {
  const { id } = useParams();
  const { todos, updateTodo } = useTodos();
  const navigate = useNavigate();

  const todo = todos.find(t => t.id === Number(id));
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);

  const updateHandler = () => {
    updateTodo(todo.id, { ...todo, title, description });
    navigate("/");
  };

  return (
    <div className="page">
      <h2>Edit Task</h2>

      <div className="card form">
        <label>Task Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} />

        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />

        <div className="form-actions">
          <button className="primary-btn" onClick={updateHandler}>
            ✔ Update Task
          </button>
          <button className="cancel-btn" onClick={() => navigate("/")}>
            ✖ Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTodo;
