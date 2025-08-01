import Card from "@/components/card"
import Link from "next/link"
const ArchivedNotificationPage = () => {
  return (
    <Card>
        <div>Archived Notification Page</div>
        <div style={{color:'blue'}}>
            <Link href='/complex-dashboard'>Default</Link>
        </div>
    </Card>
  )
}

export default ArchivedNotificationPage