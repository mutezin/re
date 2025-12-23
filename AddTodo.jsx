import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTodos } from "../context/TodoContext";
import "./Form.css";
import "./Page.css";

const AddTodo = () => {
  const { addTodo } = useTodos();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    addTodo({
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    });
    navigate("/");
  };

  return (
    <div className="page">
      <h2>Create New Task</h2>

      <form className="card form" onSubmit={submitHandler}>
        <label>Task Title</label>
        <input onChange={e => setTitle(e.target.value)} required />

        <label>Description</label>
        <textarea onChange={e => setDescription(e.target.value)} required />

        <div className="form-actions">
          <button className="primary-btn">✔ Create Task</button>
          <button type="button" className="cancel-btn" onClick={() => navigate("/")}>
            ✖ Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTodo;
