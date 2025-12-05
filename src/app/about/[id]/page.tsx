import { increaseCount } from "@/lib/store/userSlice"

import { useAppDispatch } from "@/lib/store/hookType"

function AboutId(){
    const dispatch= useAppDispatch()
    const num=90
    dispatch(increaseCount(num))
    return(
        <>
        <h1>this is a about id page</h1>
        <h3></h3>
        </>
    )
}

export default AboutId