import Card from "@/components/card"
import Link from "next/link"
const NotificationPage = () => {
  return (
    <>
        <Card>
        <div>Notification Page</div>
        
        <div style={{color:'blue'}}>
            <Link href='/complex-dashboard/archived'>Archived</Link>
        </div>
        </Card>
    </>
  )
}

export default NotificationPage