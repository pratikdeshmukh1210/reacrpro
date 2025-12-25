import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {addUser} from "../features/AuthSlice"

const Register = ({setToggle}) => {
  let dispatch = useDispatch() ;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();


  
  const onSubmit = (data) => {
    dispatch(addUser(data)) ;
  
    alert("added successfully");

  };

  return (
    <div className="min-h-screen flex items-center justify-center   bg-black">
      <div className="w-full max-w-md p-8 bg-black text-white rounded-2xl shadow-lg flex flex-col gap-4">
        <h1 className="text-center text-3xl font-semibold mb-6 ">
          Create account 
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Fullname
            </label>
            <input
              type="text"
              {...register("fullname", { required: "Fullname is required" })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.fullname ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
              placeholder="Full name"
            />
            {errors.fullname && (
              <span className="text-red-500 text-xs">
                {errors.fullname.message}
              </span>
            )}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              type="text"
              {...register("email", { required: "email is required" })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
              placeholder="Email"
            />
            {errors.email && (
              <span className="text-red-500 text-xs">
                {errors.email.message}
              </span>
            )}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.password ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
              placeholder="Password"
            />
            {errors.password && (
              <span className="text-red-500 text-xs">
                {errors.password.message}
              </span>
            )}
          </div>
          <button
            type="submit"
            className="w-full py-2 mt-4 text-black bg-white rounded-lg transition font-semibold shadow"
          >
            Sign Up 
          </button>
        </form>
        <div>
          <p>
            Already have an account?{" "}
            <span
               onClick={() => setToggle((prev)=>(!prev))}
              className="text-white cursor-pointer "
            >
              Sign in 
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;