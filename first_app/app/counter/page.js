// import { metadata } from "../layout"
import Counter from "./Counter"

export const metadata = {
    title:'Counter'
}

const CounterPage = () => {
  return (
    <div>
        <h1>Counter Main Page</h1>
        <Counter />
    </div>
  )
}
export default CounterPage;