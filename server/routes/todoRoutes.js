const router = require("express").Router()
const {
  getTodos,
  createTodo,
  deleteTodo
} = require("../controllers/todoController")

router.get("/todos", getTodos)
router.post("/todos", createTodo)
router.delete("/todos/:id", deleteTodo)

module.exports = router