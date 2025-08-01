'use client'
import Link from "next/link"
import { useSearchParams, useParams } from "next/navigation";
const ArticleDetails = ()=>{
    const search = useSearchParams();
    const params = useParams();

    const lang = search.get('lang');
    const articleId = params.articleId;
    console.log(params);
    
    return (
        <>
        <h1>News Article ID: {articleId}</h1>
        <p>Reading the Language: {lang}</p>
         <Link href={`articles/${articleId}/lang=en`}>English</Link>
         <Link href={`articles/${articleId}/lang=te`}>Telugu</Link>
         <Link href={`articles/${articleId}/lang=hi`}>Hindi</Link>
        </>
    )
}
export default ArticleDetails;