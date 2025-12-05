
import { useAppSelector} from "../../lib/store/hookType"

function About(){
    const data = useAppSelector((store)=>store.userSlice)
    return(
        <>
        <h1>this is a about  page</h1>
        <h2>{data.name} - {data.role} - {data.id} - {data.count}</h2>
        </>
    )
}

export default About