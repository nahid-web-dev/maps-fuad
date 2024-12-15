import { Outlet } from "react-router-dom"
import { useState } from "react"

function App() {

  const [userData, setUserData] = useState({
    email: '',
    password: ''
  })
  const [linkOwner, setLinkOwner] = useState()

  return (
    <div>
      <Outlet context={{ userData, setUserData, linkOwner, setLinkOwner }} />
    </div>
  )
}

export default App
