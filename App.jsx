import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import TodoList from "./pages/TodoList";
import AddTodo from "./pages/AddTodo";
import EditTodo from "./pages/EditTodo";
import TodoDetails from "./pages/TodoDetails";
import { TodoProvider } from "./context/TodoContext";

function App() {
  return (
    <TodoProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<TodoList />} />
          <Route path="/add" element={<AddTodo />} />
          <Route path="/edit/:id" element={<EditTodo />} />
          <Route path="/todo/:id" element={<TodoDetails />} />
        </Routes>
      </BrowserRouter>
    </TodoProvider>
  );
}

export default App;
