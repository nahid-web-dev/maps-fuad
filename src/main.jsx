import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SignIn from './pages/SignIn.jsx'
import Home from './pages/Home.jsx'
import Loading from './pages/Loading.jsx'
import Password from './pages/Password.jsx'
import NotFound from './pages/NotFound.jsx'
import AdminHome from './pages/AdminHome.jsx'
import AdminRoot from './pages/AdminRoot.jsx'
import AdminUsers from './pages/AdminUsers.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminLink from './pages/AdminLink.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <StrictMode><App /></StrictMode>,
    children: [
      {
        path: '/:username',
        element: <Home />
      },
      {
        path: '/signin',
        element: <SignIn />
      },
      {
        path: '/password',
        element: <Password />
      },
      {
        path: '/loading/:docId',
        element: <Loading />
      },
    ]
  },
  {
    path: '/admin',
    element: <AdminRoot />,
    children: [
      {
        path: '/admin/',
        element: <AdminHome />
      },
      {
        path: '/admin/users',
        element: <AdminUsers />
      },
      {
        path: '/admin/link',
        element: <AdminLink />
      },
      {
        path: '/admin/login',
        element: <AdminLogin />
      },
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])

createRoot(document.getElementById('root')).render(

  <RouterProvider router={router} />

)
