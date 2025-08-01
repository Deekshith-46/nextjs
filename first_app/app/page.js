import Header from "./components/Header";
import Link from "next/link";
export default function Home() {
  return (
    <div>
      <h1>Hello World</h1>
      <Link href='/blog'>Blog</Link>
      <Link href='/product'>Product</Link>

      <Link href='/articles/breaking-news-123?lang=en'>Read in English</Link>
      <Link href='/articles/breaking-news-123?lang=te'>Read in Telugu</Link>
      <Header/>
    </div>
  );
}