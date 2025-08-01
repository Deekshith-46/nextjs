// "use client";
// import Link from "next/link";
// import { useState, useEffect } from "react";

// const page = () => {
//   const [laptops, setLaptop] = useState([]);

//   const productList = async () => {
//     const response = await fetch("http://localhost:3000/api/products/laptops");
//     const data = await response.json();
//     console.log(data);
//     setLaptop(data);
//   };

//   useEffect(() => {
//     productList();
//   }, []);

//   const deleteItem = async(id)=>{
//     const res = await fetch(`http://localhost:3000/api/products/laptops?laptopId=${id}`,{
//         method:'DELETE'
//     })

//     if(res.ok){
//         alert("Laptop Deleted Successfully")
//         productList();
//     }
//   }

//   // Inline style objects
//   const tableStyle = {
//     width: "80%",
//     margin: "20px auto",
//     borderCollapse: "collapse",
//     boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
//     fontFamily: "Arial, sans-serif"
//   };

//   const thStyle = {
//     backgroundColor: "#f4f4f4",
//     padding: "10px",
//     border: "1px solid #ddd",
//     textAlign: "left",
//   };

//   const tdStyle = {
//     padding: "10px",
//     border: "1px solid #ddd",
//   };

//   const headingStyle = {
//     textAlign: "center",
//     marginTop: "30px",
//     fontSize: "28px",
//     fontWeight: "bold",
//   };

//   return (
//     <>
//       <h1 style={headingStyle}>Laptop Products List</h1>
//       <table style={tableStyle}>
//         <thead>
//           <tr>
//             <th style={thStyle}>Laptop ID</th>
//             <th style={thStyle}>Name</th>
//             <th style={thStyle}>Model</th>
//             <th style={thStyle}>Price</th>
//             <th style={thStyle} className="col-span-2">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {laptops.map((item) => {
//             const { _id, lapName, lapModel, lapPrice } = item;
//             return (
//               <tr key={_id}>
//                 <td style={tdStyle}>{_id}</td>
//                 <td style={tdStyle}>{lapName}</td>
//                 <td style={tdStyle}>{lapModel}</td>
//                 <td style={tdStyle}>{lapPrice}</td>
//                 <td>
//                     <Link href={`/allProducts/laptops/${_id}`}>
//                         <button>Update</button>
//                     </Link>
//                 </td>
//                 <td>
//                     <button onClick = {()=>deleteItem(_id)}>Delete</button>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//       <Link href={`/addProducts/add-laptop`}>
//           <button className="bg-amber-500 p-3 cursor-pointer">Back</button>
//       </Link>
//     </>
//   );
// };

// export default page;


"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const page = () => {
  const [laptops, setLaptop] = useState([]);

  const productList = async () => {
    const response = await fetch("http://localhost:3000/api/products/laptops");
    const data = await response.json();
    setLaptop(data);
  };

  useEffect(() => {
    productList();
  }, []);

  const deleteItem = async (id) => {
    const confirmed = confirm("Are you sure you want to delete this laptop?");
    if (!confirmed) return;

    const res = await fetch(`http://localhost:3000/api/products/laptops?laptopId=${id}`, {
      method: 'DELETE'
    });

    if (res.ok) {
      alert("Laptop Deleted Successfully");
      productList();
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Laptop Products List</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 shadow-md rounded-md">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-left border-b">Laptop ID</th>
              <th className="p-3 text-left border-b">Name</th>
              <th className="p-3 text-left border-b">Model</th>
              <th className="p-3 text-left border-b">Price</th>
              <th className="p-3 text-left border-b" colSpan={2}>Action</th>
            </tr>
          </thead>
          <tbody>
            {laptops.map((item) => {
              const { _id, lapName, lapModel, lapPrice } = item;
              return (
                <tr key={_id} className="hover:bg-gray-50">
                  <td className="p-3 border-b">{_id}</td>
                  <td className="p-3 border-b">{lapName}</td>
                  <td className="p-3 border-b">{lapModel}</td>
                  <td className="p-3 border-b">{lapPrice}</td>
                  <td className="p-3 border-b">
                    <Link href={`/allProducts/laptops/${_id}`}>
                      <button className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-3 rounded">
                        Update
                      </button>
                    </Link>
                  </td>
                  <td className="p-3 border-b">
                    <button
                      onClick={() => deleteItem(_id)}
                      className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 text-center">
        <Link href={`/addProducts/add-laptop`}>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded">
            Add New Laptop
          </button>
        </Link>
      </div>
    </div>
  );
};

export default page;
