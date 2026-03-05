const pool = require("../db")

exports.getTodos = async (req, res) => {
  try {
    const todos = await pool.query("SELECT * FROM todo")
    res.json(todos.rows)
  } catch (err) {
    console.error(err.message)
  }
}

exports.createTodo = async (req, res) => {
  try {
    const { description } = req.body

    const newTodo = await pool.query(
      "INSERT INTO todo(description) VALUES($1) RETURNING *",
      [description]
    )

    res.json(newTodo.rows[0])
  } catch (err) {
    console.error(err.message)
  }
}

exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params

    await pool.query(
      "DELETE FROM todo WHERE todo_id = $1",
      [id]
    )

    res.json("Todo deleted")
  } catch (err) {
    console.error(err.message)
  }
}