


// ab hami ley sabai reducers lai aauta thauma store garnu paro

import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice"
import teacherSlice from "./teacherSlice"


// usnig configureStore function that accepts object key value so key is reducer and there value are reducres from different slice
// to give global access to all reducers or slice
const store=configureStore({
    reducer:{
        userSlice,
        teacherSlice
    }
})

export default store


// now react-redux package to connect store with different react/next components 
// this package give different hooks lilke useSelector{like not update just select (* from db like )} , useDispatch{it work like db queries create delete update etc } 

// to give custom type to our hooks

export type AppDispatch= typeof store.dispatch //for useDispatch
export type RootState= ReturnType<typeof store.getState> //for useSelector and many more