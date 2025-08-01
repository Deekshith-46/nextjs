// "use client";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { useState, useEffect } from "react";

// const page = () => {
//   const { laptopId } = useParams();
//   // console.log(laptopId);

//   const [lapName, setLapName] = useState("");
//   const [lapModel, setLapModel] = useState("");
//   const [lapPrice, setLapPrice] = useState("");

//   const laptopDetails = async () => {
//     const response = await fetch(
//       `http://localhost:3000/api/products/laptops/update/${laptopId}`
//     );
//     const data = await response.json();
//     const { productRecord } = data;
//     // console.log(data.productRecord);
//     setLapName(productRecord.lapName);
//     setLapModel(productRecord.lapModel);
//     setLapPrice(productRecord.lapPrice);
//   };
//   useEffect(() => {
//     laptopDetails();
//   }, []);

//   const updateLaptopDetails = async (e) => {
//     e.preventDefault();
//     const newResponse = await fetch(
//       `http://localhost:3000/api/products/laptops?laptopId=${laptopId}`,
//       {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ lapName, lapModel, lapPrice })
//       }
//     );

//     const newData = await newResponse.json();
//     console.log("updates", newData);

//     alert("Laptop Updated Successfully")
//   };
//   return (
//     <div>
//       <h1>Dynamic routing</h1>
//       <form className="form" onSubmit={updateLaptopDetails}>
//         <label htmlFor="name">Name: </label>
//         <input
//           type="text"
//           name="name"
//           value={lapName}
//           onChange={(e) => setLapName(e.target.value)}
//         />
//         <br />
//         <label htmlFor="model">Model: </label>
//         <input
//           type="text"
//           name="model"
//           value={lapModel}
//           onChange={(e) => setLapModel(e.target.value)}
//         />
//         <br />
//         <label htmlFor="price">Price: </label>
//         <input
//           type="text"
//           name="price"
//           value={lapPrice}
//           onChange={(e) => setLapPrice(e.target.value)}
//         />
//         <br />
//         <button type="submit">Update Laptop</button>
//       </form>

//       <Link href={`/allProducts/laptops`}>
//         <button>Back to List</button>
//       </Link>
//     </div>
//   );
// };

// export default page;


"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

const page = () => {
  const { laptopId } = useParams();

  const [lapName, setLapName] = useState("");
  const [lapModel, setLapModel] = useState("");
  const [lapPrice, setLapPrice] = useState("");

  const laptopDetails = async () => {
    const response = await fetch(
      `http://localhost:3000/api/products/laptops/update/${laptopId}`
    );
    const data = await response.json();
    const { productRecord } = data;
    setLapName(productRecord.lapName);
    setLapModel(productRecord.lapModel);
    setLapPrice(productRecord.lapPrice);
  };

  useEffect(() => {
    laptopDetails();
  }, []);

  const updateLaptopDetails = async (e) => {
    e.preventDefault();
    const newResponse = await fetch(
      `http://localhost:3000/api/products/laptops?laptopId=${laptopId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ lapName, lapModel, lapPrice }),
      }
    );

    const newData = await newResponse.json();
    console.log("updates", newData);

    alert("Laptop Updated Successfully");
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow-md">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Update Laptop</h1>

      <form onSubmit={updateLaptopDetails} className="space-y-4">
        <div>
          <label htmlFor="name" className="block font-medium text-gray-700">Name:</label>
          <input
            type="text"
            id="name"
            value={lapName}
            onChange={(e) => setLapName(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="model" className="block font-medium text-gray-700">Model:</label>
          <input
            type="text"
            id="model"
            value={lapModel}
            onChange={(e) => setLapModel(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="price" className="block font-medium text-gray-700">Price:</label>
          <input
            type="text"
            id="price"
            value={lapPrice}
            onChange={(e) => setLapPrice(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-200"
        >
          Update Laptop
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link href="/allProducts/laptops">
          <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition duration-200">
            Back to List
          </button>
        </Link>
      </div>
    </div>
  );
};

export default page;
