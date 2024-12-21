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
    path: '*',
    element: <NotFound />
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
