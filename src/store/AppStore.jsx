import { configureStore } from "@reduxjs/toolkit";
import  authReducer from '../features/AuthSlice'

 export  const Store = configureStore({
    reducer:{
        auth:  authReducer ,
    }
})