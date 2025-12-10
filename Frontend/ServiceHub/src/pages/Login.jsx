import React from "react";

function Login() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white shadow p-6 rounded w-80">
        <h1 className="text-2xl mb-4 text-center font-bold">Login</h1>

        <input type="email" placeholder="Email"
          className="border p-2 w-full mb-3" />

        <input type="password" placeholder="Password"
          className="border p-2 w-full mb-3" />

        <button className="bg-blue-600 text-white p-2 w-full">Login</button>
      </div>
    </div>
  );
}

export default Login;
