import Image from "next/image"
import nature from "../../public/nature.jpeg"
const page = () => {
  return (
    <div>
        <h1>Nature page</h1>
        <img src="nature.jpeg" alt="Img1" width={200} height={200} />
        <hr />
        <Image src={nature} width={200} height={200}/>
        <hr />
        <Image src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBQ0T7aoJsbSdshP9oAxUyH5pV09F5Pi_tQg&s' width={200} height={200}/>
    </div>
  )
}

export default page