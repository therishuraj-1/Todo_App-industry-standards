import React, { useContext } from 'react'
import { TodoContext } from '../context/TodoProvider'

const TodoUi = () => {
    const {AddTodo,DeleteTodo,input,CompleteTodo,saveEdit,StartEdit,setInput,todos,editId,editinput,setEditInput}=useContext(TodoContext);
  return (
    <div className='bg-gray-300 p-5 m-5 w-1/2 flex flex-col'>
      <input type="text" placeholder='ADD task' className='border-2 h-12 p-1 font-semibold'
       value={input} onChange={(e)=>setInput(e.target.value)} />
      <button onClick={AddTodo} className='bg-green-400 p-1 font-bold h-12 my-1'>ADD</button>
      {editId !== null && (
        <>
          <input type="text" value={editinput} className='border-2 h-10 p-1 font-semibold' onChange={(e)=>setEditInput(e.target.value)} />
         <button  className='bg-cyan-500 p-1 px-2 font-bold mx-1 text-white my-1'  onClick={saveEdit}>Save</button>
         <button className='bg-red-500 p-1 px-2 font-bold mx-1 text-white my-1'  onClick={()=>saveEdit(null)}>Cancel</button>
        </>
       
      )}
       <ul>{todos.map(list=>
        <li className='bg-gray-400 p-2 font-bold m-1 text-xl' key={list.id}><span style={{textDecoration: list.completed ? "line-through" : "none" }}>{list.text}</span>
         <button className='bg-blue-500 p-1 px-2 font-bold ml-1 mx-1 text-white my-1' onClick={()=>StartEdit(list)}>Edit</button>
        <button className='bg-red-500 p-1 px-2 font-bold mx-1 text-white my-1' onClick={()=>DeleteTodo(list.id)}>Delet</button>
        <button className='bg-sky-500 p-1 px2 font-bold mx-1 text-white my-1' onClick={()=>CompleteTodo(list.id)}>{list.completed ? "COMPLETED" : "COMPLETE"}</button></li>
       )}</ul>
    </div>
  )
}

export default TodoUi;
