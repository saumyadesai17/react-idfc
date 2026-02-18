import { useEffect, useState } from 'react'
import axios from 'axios'

const TODOS_URL = 'https://mocki.io/v1/5af01e4d-ed9f-4ed5-871f-2c7477860e25'

function useTodos() {
    const [todos, setTodos] = useState([])
    const [empty, setEmpty] = useState(false)
    const [disabled, setDisabled] = useState(false)

    useEffect(() => {
        axios
            .get(TODOS_URL)
            .then((response) => {
                setTodos(response.data)
                console.log('todos fetched', response.data)
            })
            .catch((error) => {
                console.error('Error fetching todos:', error)
            })
    }, [])

    const toggleTodo = (todo) => {
        setTodos(todos.map((t) => (t.id === todo.id ? { ...t, completed: !t.completed } : t)))
    }

    const addTodo = (title) => {
        const trimmed = title.trim()
        if (trimmed === '') {
            alert('Please enter a todo item')
            return false
        }
        const newTodo = {
            id: todos.length + 1,
            title: trimmed,
            completed: false,
        }
        setTodos([...todos, newTodo])
        return true
    }

    const clearCompleted = () => {
        const filteredTodos = todos.filter((t) => t.completed === false)
        setTodos(filteredTodos)
        if (filteredTodos.length === 0) {
            setEmpty(true)
            setDisabled(true)
        }
    }

    return {
        todos,
        empty,
        disabled,
        toggleTodo,
        addTodo,
        clearCompleted,
    }
}

export default useTodos
