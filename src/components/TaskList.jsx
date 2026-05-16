import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchtodo } from "../features/TaskSlice"
import { removeTask } from '../features/TaskSlice'
import Edit from './Edit'


const TaskList = () => {
    const dispatch = useDispatch()
    const tasks = useSelector(state => state.tasks.tasks)
    const loading = useSelector(state => state.tasks.loading)
    const error = useSelector(state => state.tasks.error)
    const status = useSelector(state => state.tasks.status)
    const [filter, setfilter] = useState("All")
    useEffect(() => {
        dispatch(fetchtodo())
    }, [dispatch])

    if (loading) {
        return <p className='text-green-500 text-xl'>Tasks Are loading.....</p>
    }
    if (error) {
        return <p className='text-red-500 text-xl'>There is an error</p>
    }
    const filterTask = tasks.filter((e) => {
          return filter==="All" && e.status || e.status===filter
    })
    return (
        <div className='mt-5 '>
            <div className='mt-2 ]'>
                <div className="flex justify-between mb-3">
                    <p>Tasks :</p>
                    <div>
                        <select value={filter} onChange={(e) => setfilter(e.target.value)} className='border border-gray-300 outline-purple-300 w-full'>
                            <option value="All" >All</option>
                            <option value="To Do" >To Do</option>
                            <option value="Progress">Progress</option>
                            <option value="Completed" >Completed</option>
                        </select>
                    </div>
                </div>
                <ul className={` ${filterTask.length >3 && 'overflow-y-scroll'} max-h-[500px]`}>
                    {
                        filterTask.map((item) => (
                            <li key={item.id} className='relative mt-2 flex flex-row justify-between bg-gray-100 py-4 items-center px-4  '>
                                <div>
                                    <p className='text-gray-700 font-medium'>{item.title}</p>
                                    {item.description && <p className='text-gray-600 text-sm'>{item.description}</p>}
                                    <div className='flex gap-2'>
                                        <p className='text-sm text-gray-700'>Status :</p>
                                        <p className={`text-sm  underline italic ${item.status === "To Do" && 'text-yellow-400'
                                            || item.status === "Progress" && 'text-blue-400' || item.status === "Completed" && 'text-green-400'}`}>{item.status}</p>
                                    </div>
                                </div>
                                <div className='flex gap-2 '>
                                    <Edit item={item} />

                                    <button className='bg-red-500 active:scale-95 text-white px-2 rounded-lg block' onClick={() => dispatch(removeTask(item))}>Delete</button>

                                </div>
                            </li>
                        ))
                    }
                </ul>

            </div>

        </div>
    )
}

export default TaskList