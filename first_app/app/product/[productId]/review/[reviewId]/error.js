'use client'
import { useRouter } from "next/navigation";
import { startTransition } from "react";
import '../../../../(auth)/style.css'
const ErrorBoundary = ({error, reset})=>{
    const router = useRouter();
    const reload = ()=>{
        startTransition(()=>{
            router.refresh();
            reset();
        })
    }
    return(
        <>
            <div className="p-2">
                <h1>{error.message}</h1>
                <button className="border-2 p-2 text-emerald-400 cursor-pointer" onClick={()=> reload()}>Try Again</button>
            </div>
            
        </>
    )
}

export default ErrorBoundary;