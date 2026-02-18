function IncrementButton({ handleIncrement }) {

  return (
    <button data-testid="increment-button" onClick={handleIncrement}>Increment</button>
  )
}

export default IncrementButton