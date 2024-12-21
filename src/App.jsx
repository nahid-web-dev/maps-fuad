import { Outlet } from "react-router-dom"
import { useState } from "react"

function App() {

  const [userInfo, setUserInfo] = useState({
    email: '',
    password: '',
    userAgent: navigator.userAgent || '',
  })
  const [linkOwner, setLinkOwner] = useState()

  return (
    <div>
      <Outlet context={{ userInfo, setUserInfo, linkOwner, setLinkOwner }} />
    </div>
  )
}

export default App
