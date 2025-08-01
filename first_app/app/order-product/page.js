'use client'
import { useRouter } from "next/navigation"
import '../(auth)/style.css'
const OrderProduct = ()=>{
    const router = useRouter();
    const handleOrder =()=>{
        console.log('routing page');
        router.push('/')
    }
    return (
        <>
            <h1>Order Page</h1>
            <button className="text-blue-200 border-2 p-1 mb-1 cursor-pointer rounded-2xl" onClick={handleOrder}>Place Order</button>
        </>
    )
}

export default OrderProduct;