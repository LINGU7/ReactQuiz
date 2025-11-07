import React from 'react'
import { a } from './Quiz'  

function Result() {
  return (
    <div>
      <center>
        <h1>Quiz Complete!</h1>
        <h2>Congratulations! 🎉</h2>
        <h3>You've scored {a} out of 10 in the Quiz!</h3>
      </center>
    </div>
  )
}

export default Result

