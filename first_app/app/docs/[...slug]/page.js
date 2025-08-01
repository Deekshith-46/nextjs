'use client'
import { useParams } from "next/navigation"

const Docs = () => {
    const params = useParams();
    const {slug} = params;
    console.log(slug);
    
    if(slug?.length == 2){
      return <h1>View of feature {slug[0]} and concept {slug[1]}</h1>
    }
    else if(slug?.length == 1){
      return <h1>View of Feature: {slug[0]}</h1>
    }
  return (
    <div>Docs View page</div>
  )
}

export default Docs