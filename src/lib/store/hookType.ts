// yaha hami ley dispatch and selector hook loi custom type dinxam

import { useDispatch, useSelector } from "react-redux";
import {AppDispatch,RootState} from "../store/store"


// hooks + type =>custome hook

export const useAppDispatch= useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

// another method for useSelector

// export newUseAppSelector: TypedUseSelectorHook <RootState>()= useSelector