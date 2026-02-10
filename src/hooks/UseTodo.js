import React, { useEffect, useReducer, useState } from "react";


export function UseTodo(){ 

const [input,setInput]=useState("");
const [todos,dispatch]=useReducer(todoReducer,[],internal);
const [editinput,setEditInput]=useState("");
const [editId,setEditId]=useState(null);
function internal() {
    const saved = localStorage.getItem("todolist")
 return saved ? JSON.parse(saved) : [] 
}

 useEffect(()=>{
    localStorage.setItem("todolist",JSON.stringify(todos))
 },[todos])

 

function todoReducer(state,action) {
 
    switch (action.type) {
        case "ADD" :
            return(
                 [...state,action.payload] )
            
        case "DELETE":
            return state.filter(todo=>
                todo.id !== action.payload )

        case "EDIT":
            return state.map(todo=>
                todo.id === action.payload.id
                ? {...todo,text:action.payload.text}
                : todo
            )

        case "COMPLETE":
            return state.map(todo=>
                todo.id === action.payload 
            ? {...todo ,completed: !todo.completed} 
        :todo  )
    
        default:
            return state;    
    }  

    
}
  const AddTodo = () => {
    if(input.trim() === "" || todos.some(todo=> todo.text.toLowerCase() === input.trim().toLowerCase())) return alert("PLEASE ADD SOME NEW TASK")
      dispatch({
        type: "ADD",payload:{
            id:Date.now(),
            text:input,
            completed:false
        }
      })
      setInput("")
  }
    const DeleteTodo = (id) => {
        dispatch({
            type: "DELETE",payload:id
        })
    }
     const CompleteTodo = (id) => {
        dispatch({
            type: "COMPLETE",payload:id
        })
     }
    const StartEdit = (list)=>{
        setEditId(list.id);
        setEditInput(list.text);
    }
    const saveEdit = ()=>{
        if (
  editinput.trim() === "" ||
  todos.some(
    todo =>
      todo.text.toLowerCase() === editinput.trim().toLowerCase() &&
      todo.id !== editId
  )
) return alert("Duplicate or empty task");

        dispatch({
            type:"EDIT",payload:{
                id:editId,
                text:editinput,
            }
        } ) 
        setEditId(null)
        setEditInput("")
    }
  return {AddTodo,DeleteTodo,CompleteTodo,setInput,input,saveEdit,todos,StartEdit,editId,editinput,setEditId,setEditInput}
    }