'use client'
import { useRouter } from "next/navigation"
const page = () => {
    const router = useRouter();
  return (
    <div>
        <h1>Welcome to Dashboard Page</h1>
        <button onClick={()=>router.back()}>Go back</button>
    </div>
  )
}

export default page