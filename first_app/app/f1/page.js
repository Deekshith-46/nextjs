import Link from "next/link";

const F1 = ()=>{
    return (
        <>
            <div>F1 Page</div>
            <div style={{color:'blue'}}>
                <Link href='/f1/f2'>F2</Link>
                <Link href='/f3'>F3</Link>
            </div>
        </>
    )
}

export default F1;