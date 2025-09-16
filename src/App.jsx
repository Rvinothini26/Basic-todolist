import React, { useState } from 'react'

function App() {
  const [todo,setTodo]=useState("");
  const[todolist,setTodolist]=useState([]);
  const AddTodo=()=>{
    if(todo.trim()==="") return;
    setTodolist([...todolist,{id:Date.now(),text:todo,completed:false}])
    setTodo('')
  }
  const togglecomplete=(id)=>{
    setTodolist(
      todolist.map((item)=>
      item.id===id?{...item,completed:!item.completed}:item)
    )
  }
  const deleteTodo=(id)=>{
    setTodolist(
      todolist.filter((item)=>item.id!==id)
    )
  }
  return (
    <div className='app-container'>
      <h1>Todo List</h1>
      <div className='input-container'>
        <input type="text" placeholder='Add a new task' value={todo}
         onChange={(e)=>setTodo(e.target.value)}/>
         <button className='add-btn' onClick={AddTodo}>Add</button>
      </div>
      <ul className='todo-list'>
        {todolist.map((item)=>(
          <li key={item.id} onClick={()=>togglecomplete(item.id)}
          style={{cursur:'pointer',textDecoration:item.completed?'line-through':'none',
            color:item.completed?'gray':'black'}}
          ><span>{item.text}</span>
          <button className='delete-btn'  onClick={(e)=>{e.stopPropagation();
            deleteTodo(item.id)
          }}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
