import React from 'react'
import { useState } from 'react'
import IncrementButton from '../IncrementButton'
import DecrementButton from '../DecrementButton'
import '../../css/Counter.css'


function Counter() {
    const [count, setCount] = useState(0)
    const [isDisabled, setIsDisabled] = useState(true)

    const handleIncrement = () => {
        setCount(count + 1)
        setIsDisabled(false)
    }

    const handleDecrement = () => {
        if (isDisabled) {
            return
        }
        setCount(count - 1)
        if (count - 1 === 0) {
            setIsDisabled(true)
        }
    }

    return (
        <>
            <div className='counter' data-testid="counter">{count}</div>
            <IncrementButton handleIncrement={handleIncrement} />
            <DecrementButton handleDecrement={handleDecrement} isDisabled={isDisabled} />
        </>
    )
}

export default Counter