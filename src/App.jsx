import React from 'react'
import TodoUi from './components/TodoUi'
import TodoProvider from './context/TodoProvider'

const App = () => {
  return (
    <div>
        <TodoProvider>
           <TodoUi /> 
           </TodoProvider>
    </div>
  )
}

export default App
