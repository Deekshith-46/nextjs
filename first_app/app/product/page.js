import Link from "next/link"

function getRandomNum(count){
  return Math.floor(Math.random()* count)
}

const Product = () => {
  let productId = 100;
  const random = getRandomNum(2);
    console.log(random);
    if(random == 1){
      throw new Error('Error occured in Products');
    }
  return (
    <div>
      <h1>Product Page</h1>
      <h3><Link href='/product/1'>Product 1</Link></h3>
      <h3><Link href='/product/2'>Product 2</Link></h3>
      <h3><Link href='/product/3' replace>Product 3</Link></h3>
      <h3><Link href={`product/${productId}`}>Product {productId}</Link></h3>
    </div>
  )
}

export default Product