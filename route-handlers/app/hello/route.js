import { redirect } from "next/navigation"
export async function GET() {
    redirect('/hello/about')
}