const url = 'https://jsonplaceholder.typicode.com/posts';

const page = async() => {
    const response = await fetch(url);
    const data = await response.json();
    // console.log(data);
    
  return (
    <div>
        {data.map((item)=>{
            const {title, body, id} = item;
            return (
                <>
                    {`${id} - ${title}`}
                    <hr/>
                </>
            )
        })}
    </div>
  )
}

export default page