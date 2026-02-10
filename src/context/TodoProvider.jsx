import React, { createContext } from 'react'
import { UseTodo } from '../hooks/UseTodo';

export const TodoContext = createContext(null);
const TodoProvider = ({children}) => {
    const {AddTodo,DeleteTodo,CompleteTodo,input,saveEdit,todos,setInput,StartEdit,editId,editinput,setEditId,setEditInput}=UseTodo();
  return (
    
      <TodoContext.Provider value={{AddTodo,DeleteTodo,setEditId,setEditInput,saveEdit,todos,input,StartEdit,CompleteTodo,setInput,editId,editinput}} >
        {children}
      </TodoContext.Provider>
  )
}

export default TodoProvider
