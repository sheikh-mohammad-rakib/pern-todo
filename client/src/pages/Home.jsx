import { useEffect, useState } from "react"
import { getTodos, addTodo, deleteTodo } from "../api/todoApi"
import AddTodo from "../components/AddTodo"
import TodoList from "../components/TodoList"

function Home() {

  const [todos, setTodos] = useState([])

  const loadTodos = async () => {
    const res = await getTodos()
    setTodos(res.data)
  }

  const handleAdd = async (description) => {
    await addTodo(description)
    loadTodos()
  }

  const handleDelete = async (id) => {
    await deleteTodo(id)
    loadTodos()
  }

  useEffect(()=>{
    loadTodos()
  },[])

  return (
    <div className="max-w-md mx-auto mt-10">

      <h1 className="text-2xl font-bold mb-4">
        PERN Todo
      </h1>

      <AddTodo onAdd={handleAdd}/>

      <TodoList
        todos={todos}
        onDelete={handleDelete}
      />

    </div>
  )
}

export default Home