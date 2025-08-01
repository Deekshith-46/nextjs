"use server"

import  DBConnection  from "../lib/config/db.js";
import UserModel from "../lib/model/user.js";


export async function registerAction(registerDetails){
    console.log("server", registerDetails);
    try{
        await DBConnection();
        await UserModel.create(registerDetails)
    } catch(err){
        console.log(err);
        
    }
    
}