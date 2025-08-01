import Link from "next/link"
import { resolve } from "styled-jsx/css"
export const metadata = {
  title:'Blog'
}

const Blog = async() => {
  await new Promise((resolve)=>{
    setTimeout(()=>{
      resolve('Delay Loading')
    }, 2000)
  })
  return (
    <div>
      <h1>Blog Page</h1>
      <Link href='/'>Home</Link>
    </div>
  )
}

export default Blog