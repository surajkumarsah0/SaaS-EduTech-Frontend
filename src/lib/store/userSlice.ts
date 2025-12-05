import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IInitialUserData } from "./types";
import API from "../http";

const initialState:IInitialUserData={
    name:"suraj kumar sah",
    id:4,
    role:"Admin",
    count:0
}


const userSlice=createSlice({

    name:"user",//room name like (room no1,2,3 etc),
    initialState,
    reducers:{
        //state==>Store or variable
        //action==>trigger garda pathaune data as parameter
        increaseCount:(state,action:PayloadAction<number>)=>{
             state.count=action.payload
        },
        decreaseCount:(state,action:PayloadAction<number>)=>{
                state.count=action.payload
        },
        changeName(state,action:PayloadAction<string>){
            state.name=action.payload
        },
        changeId(state,action:PayloadAction<number>){
            state.id=action.payload
        },

    }

})


export const {changeName,changeId,increaseCount,decreaseCount}=userSlice.actions

export default userSlice.reducer

// to call action of any slice we have to call like dispatch(add())
// type of the state is same as initial state object type 
// type of action is payloadAction<different data type>
// we always accept dynamic or passing value of state in action.payload

// ab custome thonk
//common url



//resister api
const userRegister=()=>{
    return async function userRegisterThunk(){
        const responce=await API.post("/user/register","")
        if(responce.status===200){


        }else{

        }
    }
}

//login api call
const userLogin=()=>{
    return async function userRegisterThunk(){
        const responce=await API.post("/user/login","")
        if(responce.status===200){


        }else{

        }
    }
}

//forget password api
const forgetPassword=()=>{
    return async function userRegisterThunk(){
        const responce=await API.post("/user/forget-password","")
        if(responce.status===200){


        }else{

        }
    }
}

