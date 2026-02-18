import React from 'react'

function DisplayTodos({ todos, handleTaskClick }) {

    return (
        <div className="todo-list">
            {todos.map((todo) => (
                <div key={todo.id} className="todo-item">
                    <button
                        className={todo.completed ? 'task-list selected' : 'task-list'}
                        onClick={() => handleTaskClick(todo)}
                    >
                        <b>{todo.id}</b>. {todo.title}
                    </button>
                </div>
            ))}
        </div>
    )
}

export default DisplayTodos