
import {Metadata} from "next";
import ProductDetailsClient from "./ProductDetailsClient";

//Metadata Generation
export const generateMetadata = async({params})=>{
    const {productId} = params;
    return {
        title: `Product ${productId}`,

    }
}

export default function ProductPage({params}){
    return <ProductDetailsClient productId={params.productId}/>
}