'use client'
import { usePathname } from "next/navigation"
const NotFound = () => {
    const pathname = usePathname();
    const productId = pathname.split('/')[2]
    const reviewId = pathname.split('/')[4]
    console.log(productId);
    
  return (
    <div>Review -{reviewId} NotFound in Product - {productId} Page</div>
  )
}

export default NotFound