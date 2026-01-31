import React, { useState } from "react";
import { MdDeleteForever } from "react-icons/md";

const CrudAppOne = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <div className="max-w-[500px] mx-auto my-[60px] bg-white p-8 rounded-2xl">
        <h1 className="text-center text-[#333]">Todo List</h1>
        <form action="#" onSubmit={handleAddTodo} className="flex gap-4 mb-6">
          <input
            className="flex-1 p-[0.8rem] text-base border-2 border-[#ccc] rounded-lg"
            type="text"
            placeholder="Input todo here"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="px-[1.2rem] py-[0.8rem] text-base border-0 bg-[#4caf50] text-white rounded-lg cursor-pointer"
          >
            Add
          </button>
        </form>
        <ul className="list-none p-0">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center p-[0.8rem] mb-2 bg-[#f9f9f9] rounded-lg"
            >
              <span
                onClick={() => toggleComplete(todo.id)}
                className={`cursor-pointer ${
                  todo.completed ? "line-through text-gray-500" : ""
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => handleDelete(todo.id)}
                className="bg-transparent border-0 text-[#e53935] text-[1.2rem] cursor-pointer"
              >
                <MdDeleteForever />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CrudAppOne;

/**

 * **/
