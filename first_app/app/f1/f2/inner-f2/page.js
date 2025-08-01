import Link from "next/link";

const InnerF2 = ()=>{
    return (
        <>
            <div>InnerF2 Page</div>
            <div style={{color:'blue'}}>
                <Link href='/f5'>F5</Link>
            </div>
        </>
    )
}

export default InnerF2;