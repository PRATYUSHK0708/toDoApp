import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateTask } from '../features/TaskSlice'
const Edit = ({ item }) => {
    const [Title, setTitle] = useState(item.title)
    const [description, setdescription] = useState(item.description)
    const [Status, setStatus] = useState(item.status)
    const [edit, setedit] = useState(false)
    const dispatch = useDispatch()
    const handleSubmit = () => {
        setedit(false)
        dispatch(updateTask({id:item.id,title:Title,description:description,status:Status}))
    }
    return (
        <div >
            <button className={`bg-blue-500 active:scale-95 text-white px-2 rounded-lg  ${edit ? 'hidden' : 'block'}`} onClick={() => setedit(true)}>Edit</button>
            <div className={`absolute right-0 top-1 w-[350px] max-w-full z-10  bg-white shadow-lg border border-gray-200 px-2 py-2  ${edit ? 'block' : 'hidden'}`}>
                <h2 className='text-l mt-1 mb-2 font-bold text-purple-800'>Update Task</h2>

                <div className='mb-4'>
                    <input type="text" placeholder='Task Name' value={Title} onChange={(e) => setTitle(e.target.value)} className='w-full py-2 px-2 border border-gray-300 text-sm text-gray-700 ' />
                </div>
                <div className='mb-4'>
                    <textarea name="" id="" placeholder='Task Description' value={description} onChange={(e) => setdescription(e.target.value)} className='w-full px-2 border  border-gray-300 text-sm text-gray-700 '></textarea>
                </div>
                <div className='text-gray-700 mb-3'>
                    <select value={Status} onChange={(e) => setStatus(e.target.value)} className='border border-gray-300 outline-purple-300 w-full'>
                        <option value="All" >All</option>
                        <option value="To Do" >To Do</option>
                        <option value=">Progress" >Progress</option>
                        <option value="Completed" >Completed</option>
                    </select>
                </div>

                <div className='flex gap-2'>
                    <button type='submit' className='bg-purple-800 py-1 text-white px-2 rounded-l w-full active:scale-95' onClick={() => handleSubmit()}>Update </button>
                    <button type='submit' className='bg-purple-800 py-1 text-white px-2 rounded-l w-full active:scale-95' onClick={() => setedit(false)}>Cancel </button>
                </div>
            </div>
        </div>
    )
}

export default Edit