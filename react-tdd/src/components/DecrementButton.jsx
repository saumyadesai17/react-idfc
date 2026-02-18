import React from 'react'
import '../css/DecrementButton.css'

function DecrementButton({ handleDecrement, isDisabled }) {
  return (
    <button data-testid="decrement-button" onClick={handleDecrement} disabled={isDisabled} className={isDisabled ? "disabled" : ""}>Decrement</button>
  )
}

export default DecrementButton