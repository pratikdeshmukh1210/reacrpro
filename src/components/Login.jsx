import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const Login = ({ setToggle }) => {
  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const userData = localStorage.getItem("user");

    if (userData) {
      let { email, password } = JSON.parse(userData);

      if (email === data.email && password === data.password) {
        alert("Login successfully");
        localStorage.setItem("logUser", JSON.stringify(data));
        navigate("/home");
      } else {
        alert("Invalid email or password");
      }
    } else {
      alert("User not found. Please register first");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md p-8 bg-black text-white rounded-2xl shadow-lg flex flex-col gap-4">
        <h1 className="text-center text-3xl font-semibold mb-6">
          Login
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              type="text"
              {...register("email", { required: "Email is required" })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-white transition text-black`}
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
              {...register("password", { required: "Password is required" })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.password ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-white transition text-black`}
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
            className="w-full py-2 mt-4 bg-white text-black rounded-lg font-semibold shadow"
          >
            Login
          </button>
        </form>

        <p className="text-center">
          Don’t have an account?{" "}
          <span
            onClick={() => setToggle((prev) => !prev)}
            className="cursor-pointer underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
