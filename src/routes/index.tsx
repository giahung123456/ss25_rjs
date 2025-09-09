// import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import Login from '../pages/Login'
import NotFound from '../pages/NotFound'
import Detail from '../pages/Detail'
import Product from '../pages/Product'
import Default from '../layouts/Default'
const routers = createBrowserRouter([
  {
    path: "/",
    element: <Default/>,
    children: [
      {
        index:true,
        element:<Home/>
      },
      {
        path: "detail", 
        element: <Detail />
      },
      {
        path: "product",
        element: <Product />
      },
    ]
  },
  {
    path: "/contact",
    element: <Contact />
  },
  {
    path: "login",
    element: <Login />
  },


  {
    path: "*",
    element: <NotFound />
  }
])
export default routers
