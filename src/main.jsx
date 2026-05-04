import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import About from './components/About/About.jsx'
import MainLayout from './Layout/MainLayout.jsx'
import Home from './components/Home/Home.jsx'
import User from './components/Users/User.jsx'
import Users from './components/Users/Users.jsx'
import UserDetails from './components/Users/UserDetails.jsx'

const userPromise = fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json());

const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'users',
        Component: User,
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
      },
      {
        path: 'users2',
        element: <Suspense fallback={<p>Loading...</p>}>
          <Users userPromise={userPromise} />
        </Suspense>
      },
      {
        path: 'users/:id',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`),
        Component: UserDetails
      }
    ]
  },
  {
    path: '*',
    element: <h1>Page not found 404 error</h1>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
