import { useState } from 'react'

function AddTodo({ handleAddTodo }) {
    const [title, setTitle] = useState('')

    const onSubmit = (event) => {
        event.preventDefault()
        const wasAdded = handleAddTodo(title)
        if (wasAdded) {
            setTitle('')
        }
    }

    return (
        <form className="todo-form" onSubmit={onSubmit}>
            <input
                type="text"
                placeholder="Add a new todo"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="todo-input"
            />
            <button className="todo-add-button" type="submit">Add Todo</button>
        </form>
    )
}

export default AddTodo