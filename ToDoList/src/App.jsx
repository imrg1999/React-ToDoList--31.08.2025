import React, { useState } from 'react'

const App = () => {

const [task, setTask] = useState("");
const [display, setDisplay] = useState([]);

const submitHandler =(e) => {
  e.preventDefault();
  setDisplay([...display, {task}]);
  setTask("");
}


  let renderTask = <h1>No Tasks assigned</h1>

  if(display.length>0) {
renderTask = display.map((todo, index) => {
  return(
    <li className='flex items-center mb-5'>
      <div key={index} className='flex justify-between w-2/3'>
      <h1 className='text-2xl font-bold'>Task {index+1}: {todo.task}</h1>
    </div>
    <button className='bg-blue-800 text-white px-4 py-2 text-2xl font-bold rounded' onClick={()=>{deleteTask(index)}}>
      Delete</button>
    </li>
  )
  
});

const deleteTask = (index) => {
  let copyDisplay = [...display];
  copyDisplay.splice(index,1);
  setDisplay(copyDisplay);
}

  }

  return (
    <>
    <h1 className='bg-blue-400 text-5xl text-center font-bold p-10 text-white'>
      To Do List</h1>
    
    <form className='flex justify-center' onSubmit={submitHandler}>
      <input type="text" placeholder='Enter The Task' className='border-black-500 text-xl border-2 margin-5 px-4 py-2' value={task} onChange={(e)=> {setTask(e.target.value)}}/>

      <button className='bg-blue-800 text-white px-4 py-2 text-2xl font-bold rounded border-2'>Add Task</button>
    </form>

    <hr />
    <div className='p-8 bg-slate-400'>
      <ul>{renderTask}</ul>
    </div>
    </>
  )
}

export default App