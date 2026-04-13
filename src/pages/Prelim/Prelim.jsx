import { Link, Outlet } from "react-router-dom"

function Prelim() {
  return (
    <div>
      <h1>Prelim Activities</h1>

      <Link to="act1">Act1</Link> |
      <Link to="act2">Act2</Link> |
      <Link to="act3">Act3</Link>

      <hr />

      <Outlet />
    </div>
  )
}

export default Prelim