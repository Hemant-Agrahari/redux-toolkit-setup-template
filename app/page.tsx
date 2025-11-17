'use client'
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./redux/slice/counterSlice";
import { RootState } from "./redux/store";
export default function Home() {
  const {count} = useSelector((state:RootState)=>state.counter);
  const dispatch = useDispatch()
  return (
   <div className="flex flex-row items-center justify-center h-screen gap-4">
    <button onClick={()=>dispatch(increment())}>Increment</button>
    <span>{count}</span>
    <button onClick={()=>dispatch(decrement())} disabled={count === 0}>Decrement</button>
   </div>
  );
}
