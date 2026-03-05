import TodoItem from "./TodoItem"

function TodoList({ todos, onDelete }) {

  return (
    <ul className="mt-4 space-y-2">
      {todos.map(todo => (
        <TodoItem
          key={todo.todo_id}
          todo={todo}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList