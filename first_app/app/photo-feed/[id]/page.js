"use client";
import { useParams } from "next/navigation";
import users from "../images";
import Image from "next/image";

const PhotoPage = () => {
  const params = useParams();
  const { id } = params;

  const data = users.find((user) => user.id == Number(id));

  // Safeguard if not found
  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-600 text-xl">Image not found!</p>
      </div>
    );
  }

  const { name, src, description, imageName } = data;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg overflow-hidden">
        <Image
          alt={name}
          src={src}
          width={400}
          height={400}
          className="w-full h-auto object-cover"
        />
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">📸 {imageName}</h2>
          <h3 className="text-xl font-semibold mb-2">👤 {name}</h3>
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default PhotoPage;


// "use client";
// import { useParams } from "next/navigation";
// import users from "../images";
// import Image from "next/image";

// const PhotoPage = () => {
//   const params = useParams();
//   const { id } = params;

//   const data = users.find((user) => user.id == id);
//   console.log(data.id);
//   const {name, src, description, imageName } = data;
//   return (
//     <>
//       <div>
//         <div>
//           <h2>Image Name: {imageName}</h2>
//           <Image alt={name} src={src} width={100} height={100}/>
//         </div>
//         <div>
//           <h3>Name: {name}</h3>
//           <p>{description}</p>
//         </div>
//       </div>
//     </>
//   );
// };
// export default PhotoPage;


