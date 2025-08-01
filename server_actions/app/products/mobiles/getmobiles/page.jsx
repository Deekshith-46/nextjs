import { DBConnection } from "@/app/lib/config/db";
import MobileModel from "@/app/lib/model/mobile";

export default async function MobileProducts() {
    await DBConnection()
    const allMobiles = await MobileModel.find({});

    return(
        <>
            {
                allMobiles.map((item, index)=>{
                    const {title, name, price} = item;
                    return (
                        <div key={index}>
                            <div>Mobile Title: {title}</div>
                            <div>Mobile Name: {name}</div>
                            <div>Mobile Price: {price}</div>
                            <hr />
                        </div>
                    )
                })
            }
        </>
    )
}