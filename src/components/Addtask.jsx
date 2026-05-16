import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTasks } from '../features/TaskSlice'
const Addtask = () => {
    const [Title, setTitle] = useState("")
    const [description, setdescription] = useState("")
    const [status, setstatus] = useState("")
    const dispatch = useDispatch()


    const handleSubmit = (e) => {
        dispatch(addTasks({
            id: Date.now(),
            title: Title,
            description: description,
            status: status
        }))

        setTitle("")
        setdescription("")
        setstatus("")
    }

    return (
        <div className=''>
            <div className=' '>
                <h2 className='text-center text-xl font-bold text-purple-800'>Task Management App</h2>
                <h2 className='text-l mt-5  mb-4 font-bold text-purple-800'>Add new Task</h2>

                <div className='mb-4'>
                    <input type="text" placeholder='Task Name' value={Title} onChange={(e) => setTitle(e.target.value)} className='w-full py-2 px-2 border border-gray-300 text-sm text-gray-700 ' />
                </div>
                <div className='mb-4'>
                    <textarea name="" id="" placeholder='Task Description' value={description} onChange={(e) => setdescription(e.target.value)} className='w-full px-2 border  border-gray-300 text-sm text-gray-700 '></textarea>
                </div>
                <div className='text-gray-700 mb-3'>
                    <select value={status} onChange={(e) => setstatus(e.target.value)} className='border border-gray-300 outline-purple-300 w-full'>
                        <option value="All" >All</option>
                        <option value="To Do" >To Do</option>
                        <option value="Progress">Progress</option>
                        <option value="Completed" >Completed</option>
                    </select>
                </div>

                <button onClick={() => handleSubmit()} type='submit' className={`${Title === "" && description === ""? 'bg-gray-300 cursor-not-allowed':'bg-purple-800'} py-1 text-white px-2 rounded-l w-full active:scale-95`}>Add  Task</button>
            </div>
        </div>
    )
}

export default Addtask
