import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './counterSlice'

function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  return (
    <div>
      <div className="flex items-center gap-2">
        <button
          aria-label="Increment value"
          className="px-4 py-2 rounded-lg bg-teal-200 dark:bg-teal-700 dark:text-white text-black"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <span className="text-xl font-semibold">{count}</span>
        <button
          aria-label="Decrement value"
          className="px-4 py-2 rounded-lg bg-teal-200 dark:bg-teal-700 dark:text-white text-black"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
      </div>
    </div>
  )
};

export default Counter;
