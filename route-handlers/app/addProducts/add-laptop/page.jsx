// "use client";

// import { useState } from "react";
// import "./style.css"
// import Link from "next/link";
// const page = () => {
//   const [name, setName] = useState('');
//   const [model, setModel] = useState('');
//   const [price, setPrice] = useState('');

//   const laptopHandler = async (e) => {
//     e.preventDefault();
//     const response = await fetch("http://localhost:3000/api/products/laptops", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ lapName: name, lapModel: model, lapPrice: price }),
//     });

//     if (response.ok) {
//       alert("Laptop added successfully");
//       // Reset form fields
//     setName("");
//     setModel("");
//     setPrice("");
//     }
//   };

//   return (
//     <div>
//       <div className="container">
//         <h1>Laptop Form</h1>
//         <form onSubmit={laptopHandler} className="form">
//           <label htmlFor="name">Name: </label>
//           <input
//             type="text"
//             name="name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <br />
//           <label htmlFor="model">Model: </label>
//           <input
//             type="text"
//             name="model"
//             value={model}
//             onChange={(e) => setModel(e.target.value)}
//           />
//           <br />
//           <label htmlFor="price">Price: </label>
//           <input
//             type="text"
//             name="price"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//           />
//           <br />
//           <button type="submit">Add Laptop</button>
//         </form>
//         <Link href={'/allProducts/laptops'}>
//             <button className="bg-teal-200 p-3 cursor-pointer">View List</button>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default page;


"use client";

import { useState } from "react";
import Link from "next/link";

const page = () => {
  const [name, setName] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");

  const laptopHandler = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:3000/api/products/laptops", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ lapName: name, lapModel: model, lapPrice: price }),
    });

    if (response.ok) {
      alert("Laptop added successfully");
      setName("");
      setModel("");
      setPrice("");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Add New Laptop</h1>

      <form onSubmit={laptopHandler} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-gray-700 font-medium">Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter laptop name"
            required
          />
        </div>

        <div>
          <label htmlFor="model" className="block text-gray-700 font-medium">Model:</label>
          <input
            type="text"
            name="model"
            id="model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter model number"
            required
          />
        </div>

        <div>
          <label htmlFor="price" className="block text-gray-700 font-medium">Price:</label>
          <input
            type="text"
            name="price"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter price"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition duration-200"
        >
          Add Laptop
        </button>
      </form>

      <div className="text-center mt-6">
        <Link href="/allProducts/laptops">
          <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded transition duration-200">
            View Laptop List
          </button>
        </Link>
      </div>
    </div>
  );
};

export default page;
