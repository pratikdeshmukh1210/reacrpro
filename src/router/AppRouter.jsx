import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthLayout from '../Layout/Authlayout';
import HomeLayout from '../Layout/homelayout';
import Home from "../page/Home";
import Product from "../page/Product";
import User from "../page/User";
const AppRouter = () => {
const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
  },
  {
    path: "/home",
    element: <HomeLayout />,
    children:[
      {path:"Home" ,
        element:<Home />
      },
      {
        path:"Product" ,
        element:<Product />
      },{
        path:"User" ,
        element: <User />
      } 
    ]
  },
]);


  return <RouterProvider router={router} />;
};

export default AppRouter;
