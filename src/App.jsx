import { useState } from 'react'
import './App.css'
import List from './components/List'
import AddTodo from './components/AddTodo'
import './App.css';

var list = [{
  id: 1,
  text: 'Learn React'
},
{
  id: 2,
  text: 'Build a Todo App'
},  
{
  id: 3,
  text: 'Move to Portugal'
}]



function App() {
  const [todos, setTodos] = useState(list);

function addTodo(newTodo){
  var newId = todos.length + 1;
  var newTodos = [...todos, {id: newId, text: newTodo}];
  setTodos(newTodos);
}

function deleteTodo(id){
  var newTodos = todos.filter((todo) => todo.id !== id);
  setTodos(newTodos);
}

  return (
  <>
  <List 
    className="list"
    todos={todos}
    deleteTodo={deleteTodo}
  />
  <AddTodo 
    className="todo-form"
    addTodo={addTodo}
    />
  </>
  )
}

export default App
