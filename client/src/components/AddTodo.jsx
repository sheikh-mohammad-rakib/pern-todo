import { useState } from "react"

function AddTodo({ onAdd }) {

  const [description, setDescription] = useState("")

  const handleSubmit = () => {
    onAdd(description)
    setDescription("")
  }

  return (
    <div className="flex gap-2">
      <input
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
        placeholder="Add todo"
        className="flex-1 border px-3 py-2 rounded"
      />

      <button
        onClick={handleSubmit}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </div>
  )
}

export default AddTodo