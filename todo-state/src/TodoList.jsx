import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

import "./App.css";

export default function TodoList() {
  let [todos, setTodo] = useState([
    { task: "sample task", id: uuidv4(), isDone: false},
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodo((prevTodos) => {
      return [...prevTodos, { task: newTodo, id: uuidv4(), isDone : false }];
    });
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTodo((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  let markAllDone = () => {
    setTodo((prevTodos) => {
      return prevTodos.map((todo) => {
        return {
          ...todo,
       isDone : true,
        };
      });
    });
  };
let markAsDone = (id) => {
  setTodo((prevsTodos) =>
    prevsTodos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
         isDone: true
        };
      } else {
        return todo;
      }
    })
  );
};
  return (
    <>
      <input
        placeholder="enter your tasks"
        value={newTodo}
        onChange={updateTodoValue}
      />
      <br />
      <button onClick={addNewTask}>Add Task</button>

      <br />
      <br />
      <br />
      <br />

      <hr />

      <h3>Todo List</h3>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span style={todo.isDone ? {textDecorationLine: "line-through"}: {}} >{todo.task}</span>
            &nbsp;&nbsp;&nbsp;
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              <button onClick={() => markAsDone(todo.id)}>Mask As Done</button>
          
          </li>
        ))}
      </ul>

      <br />
      <br />

      <button onClick={markAllDone}>mark Done All</button>
    </>
  );
}