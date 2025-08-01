'use client'
import { useParams } from "next/navigation"
import { notFound, redirect } from "next/navigation";

function getRandomNum(count){
  return Math.floor(Math.random()* count)
}

const ReviewDetails = () => {
    const {productId, reviewId} = useParams();
    const random = getRandomNum(2);
    console.log(random);
    if(random == 1){
      throw new Error('Error occured in Review');
    }
    if(Number(reviewId) > 1000){
        // notFound();
        redirect('/product')
    }
  return (
    <div>
        <h1>ReviewDetails Page</h1>
        <h2>Over all view of ProductID = {productId} and ReviewID = {reviewId}</h2>
    </div>
  )
}

export default ReviewDetails