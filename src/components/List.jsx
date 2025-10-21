export default function List({ todos, deleteTodo, className }) {

  function handleDelete(id){

    deleteTodo(id);
  }

  return (
    <div>
      <h2 className="list-title">Todo List</h2>
      <div>
      <ul className={className}>
        {todos.map((todo) => (
            <li key={todo.id}>{todo.text}
               <button onClick={() => handleDelete(todo.id)}>Delete Todo</button>
            </li>
        ))}
      </ul>
      </div>
    </div>
  )
}
