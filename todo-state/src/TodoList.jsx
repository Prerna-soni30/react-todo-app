import { useState } from "react";

import "./App.css";
export default function TodoList(){
    let [todos, setTodo] = useState(["sample task"]);
    let [newTodo, setNewTodo] = useState("");
      
    let addNewTask = () => {
        setTodo([...todos, newTodo]);
        setNewTodo("");
    }
    let updateTodoValue = (event) => {
       setNewTodo(event.target.value);
    }
    
    return(
        <>
        <input placeholder ="enter your tasks" value={newTodo} onChange={updateTodoValue}/>
        <br></br>
        <button onClick={addNewTask}>add task</button>
        <br></br> <br></br> <br></br> <br></br>
       
             <hr></hr>
        <h3>Todo List</h3>
        <ul>
          {
            todos.map((todo) =>(
                <li>{todo}</li>
            ))
          }
        </ul>
   
        </>
    )
}