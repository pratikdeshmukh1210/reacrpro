import React from 'react'
import { NavLink,Outlet } from 'react-router'
const homelayout = () => {
  return (
<div className="flex p-4 h-screen bg-black">
      <nav className="w-[20%] p-5 ">
        <div className="m-10">
          <h1 className="text-3xl text-white">Ecom</h1>
        </div>
        <div className="flex flex-col gap-5">
          <NavLink
            className={({ isActive }) =>
              isActive ? " text-gray-400" : " text-white"
            }
            to="/home/Home"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-gray-400" : "text-gray-500"
            }
            to="/home/User"
          >
            Users
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-gray-400" : "text-gray-500"
            }
            to="/home/Product"
          >
            Products
          </NavLink>

          <button className="text-xl cursor-pointer text-black bg-white mt-80" >
            Logout
          </button>
        </div>
      </nav>
      <div className="w-[80%] p-4  ">
        <Outlet />
      </div>
    </div>  )
}

export default homelayout