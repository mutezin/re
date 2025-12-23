import { useParams } from "react-router-dom";
import { useTodos } from "../context/TodoContext";

const TodoDetails = () => {
  const { id } = useParams();
  const { todos } = useTodos();

  const todo = todos.find(t => t.id === Number(id));

  return (
    <div>
      <h2>{todo.title}</h2>
      <p>{todo.description}</p>
      <p>Status: {todo.completed ? "Completed" : "Pending"}</p>
    </div>
  );
};

export default TodoDetails;
