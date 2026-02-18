import useTodos from '../hooks/useTodos'
import DisplayTodos from './DisplayTodos'
import AddTodo from './AddTodo'
import '../css/ToDoList.css'

// const getAllTodos = [
//   {
//     id: 1,
//     title: 'Read SpringBoot',
//     completed: false,
//   },
//   {
//     id: 2,
//     title: 'Complete Assignments',
//     completed: false,
//   },
//   {
//     id: 3,
//     title: 'Prepare Breakfast',
//     completed: false,
//   },
//   {
//     id: 4,
//     title: 'Sleep for 2 hours',
//     completed: false,
//   },
//   {
//     id: 5,
//     title: 'Take a shower',
//     completed: false,
//   }
// ]

function ToDoList() {

  const {
    todos,
    empty,
    disabled,
    toggleTodo,
    addTodo,
    clearCompleted,
  } = useTodos()

  const hasCompleted = todos.some((todo) => todo.completed)

  return (
    <>
      <h3 className="todo-title">My To-Do Tasks</h3>
      {empty ? (
        <div className="todo-empty">
          <i>Nothing to do buddy. Sleep!</i>
        </div>
      ) : (
        <>
          <AddTodo handleAddTodo={addTodo} />
          <DisplayTodos todos={todos} handleTaskClick={toggleTodo} />
          {hasCompleted && (
            <button className="todo-clear-button" onClick={clearCompleted} disabled={disabled}>Remove Completed Tasks</button>
          )}
        </>
      )
      }
    </>
  )
}

export default ToDoList