import { configureStore } from "@reduxjs/toolkit";
import TaskSLice from "./TaskSlice"

export const store=configureStore({
    reducer:{
        tasks:TaskSLice
    }
})