const url = 'https://backend-nodejs-suby.onrender.com/vendor/all-rendors'

const page = async() => {
    const response = await fetch(url);
    const data = await response.json();

    // const vendors = data.vendors;
    console.log(data);
    
  return (
    <div>page</div>
  )
}

export default page