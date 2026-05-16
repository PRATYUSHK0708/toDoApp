import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


const initialState = {
    tasks: [],
    loading: false,
    error: null,
    status: 'All'
}
export const fetchtodo = createAsyncThunk('tasks/fetchTodo', async() => {

    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
    const data = await response.json()
    return data.map((task)=>(    {
            id: task.id,
            title: task.title,
            description: '',
            status: task.completed ? "Completed" : "To Do"
        }))
})

const taskSlice=createSlice({
    name:'tasks',
    initialState,
    reducers:{
        addTasks(state,action){
            if(action.payload.title===" "&& action.payload.description===" " ){
                return 0
            } 
            state.tasks.push(action.payload)
        },
        removeTask(state,action){
            state.tasks.pop(action.payload)
        },
        updateTask(state,action){
          state.tasks=state.tasks.map((task)=>(
             task.id===action.payload.id ? action.payload : task
          ))
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchtodo.pending,(state)=>{
            state.loading=true;
            state.error=null
        }),
        builder.addCase(fetchtodo.fulfilled,(state,action)=>{
            state.loading=false
            state.tasks=action.payload
        }),
        builder.addCase(fetchtodo.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
    }
})

export const {addTasks,removeTask,updateTask}=taskSlice.actions
export default taskSlice.reducer