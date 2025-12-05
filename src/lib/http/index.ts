import axios from "axios";


const API=axios.create({
    baseURL:"http://localhost:5000",
    headers:{
        "Content-Type" : "application/json",//like hamro frontend ley backend ma jada kun form ma janza vnya (json) it is also taken default by axios
        "Accept":"application/json"//receiving formate
    }
})

export default API