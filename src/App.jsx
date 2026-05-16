import React from 'react'
import TaskList from './components/TaskList'
import Addtask from './components/Addtask'

const App = () => {
  return (
    <div className='min-h-screen  bg-gray-200 flex flex-col justify-center items-center     '>
     <div className='w-full md:w-3/4 lg:w-3/6 min-h-screen  shadow-md bg-white border border-gray-200 py-4 px-4 '>
       <Addtask />
      <TaskList  />
     </div>
    </div>
  )
}

export default App