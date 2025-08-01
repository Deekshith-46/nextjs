import { DBConnection } from "@/app/lib/config/db";
import MobileModel from "@/app/lib/model/mobile";
import React from "react";
const pages = () => {

    const handleActionMobile = async(formData)=>{
        "use server"
        await DBConnection();
        // console.log("Server actions ");
        // console.log(formData);
        
        const title = formData.get('title');
        const model = formData.get('model');
        const price = formData.get('price');

        console.log({title, model, price});
        await MobileModel.create({title:title, model:model, price:price})

    }
  return (
    <>
      <div >
        <h1>Mobile Page</h1>
        <form action={handleActionMobile}>
          <input type="text" name="title" />
          <br />
          <input type="text" name="model" />
          <br />
          <input type="text" name="price" />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
};

export default pages;
