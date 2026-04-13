import { Link, Outlet } from "react-router-dom"

function Midterm() {
  return (
    <div>
      <h1>Midterm Activities</h1>

      <Link to="act1">Act1</Link>

      <hr />

      <Outlet />
    </div>
  )
}

export default Midterm