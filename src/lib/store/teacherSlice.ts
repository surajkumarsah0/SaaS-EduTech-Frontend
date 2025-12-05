import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IInitialTeacherData } from "./types";

  const initialTeacherData:IInitialTeacherData={
        teacherName:null,
        teacherPassword:null,

    }
//createSlice==returns a subject where all reducer function can be accessed
 const teacherslice= createSlice({

    name:"teacherSlice",
    initialState:initialTeacherData,
    reducers:{
        setTeacherName(state:IInitialTeacherData,action:PayloadAction<string>){
            state.teacherName=action.payload
        },
        setTeacherPassword(state,action:PayloadAction<string>){
            state.teacherPassword="this is your password"
        }
    }
  })

//one way to access
//   const setTeacherName=teacherslice.actions.setTeacherName
//   const setTeacherPassword=teacherslice.actions.setTeacherPassword

export const {setTeacherName,setTeacherPassword}=teacherslice.actions

export default teacherslice.reducer

