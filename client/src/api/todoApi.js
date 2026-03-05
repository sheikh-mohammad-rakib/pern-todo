import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:5000"
})

export const getTodos = () => API.get("/todos")

export const addTodo = (description) =>
  API.post("/todos", { description })

export const deleteTodo = (id) =>
  API.delete(`/todos/${id}`)