
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Offer from './Components/Offer.jsx'
import Help from './Components/Help.jsx'
import Signin from './Components/Signin.jsx'
import Error from './Components/Error.jsx'
import RestaurantDetails from './Components/RestaurantDetails.jsx'
import Clock from './Components/Clock.jsx'
import Cart from './Components/Cart.jsx'
import React from 'react'
import { Suspense } from 'react';

const Body = React.lazy(() => import("./Components/Body.jsx"))

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: < Error />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<h2>Loading body...</h2>}>
            <Body />
          </Suspense>),
      },
      {
        path: "/offers",
        element: <Offer />
      },
      {
        path: "/help",
        element: <Help />
      },
      {
        path: "/signin",
        element: <Signin />
      },
      {
        path: "/restaurant/:idd",
        element: <RestaurantDetails />
      },
      {
        path: "/clock",
        element: <Clock />

      },
      {
        path: "/cart",
        element: <Cart />
      }
    ]
  },
])

createRoot(document.getElementById('root')).render(

  <RouterProvider router={appRouter}></RouterProvider>

)
