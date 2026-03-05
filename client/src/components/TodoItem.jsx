function TodoItem({ todo, onDelete }) {

  return (
    <li className="flex justify-between border px-3 py-2 rounded">
      <span>{todo.description}</span>

      <button
        onClick={()=>onDelete(todo.todo_id)}
        className="text-red-500"
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem