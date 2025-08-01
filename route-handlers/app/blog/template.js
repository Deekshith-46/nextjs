export default function BlogTemplate({children}){
    return (
        <div>
            <h1 style={{backgroundColor:'red', padding:'1rem', color:'white'}}>This is Template Page</h1>
            {children}
        </div>
    )
}