import { useState } from 'react';

export default function AddTodo({ addTodo, className }) {
  const [text, setText] = useState('')

  function handleSubmit(e){
    e.preventDefault();
    if (text.trim() === '') {
      alert('Please enter a todo item.');
      return;
    }

    addTodo(text);
    setText('');
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className={className}
      >
      <input
        type="text"
        placeholder='Write here your next todo!'
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></input>
      <button type="submit" >Add Todo</button>
    </form>
  )
}