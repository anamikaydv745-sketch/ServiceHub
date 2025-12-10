import React from "react";

function Signup() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white shadow p-6 rounded w-80">
        <h1 className="text-2xl mb-4 text-center font-bold">Signup</h1>

        <input type="text" placeholder="Name"
          className="border p-2 w-full mb-3" />

        <input type="email" placeholder="Email"
          className="border p-2 w-full mb-3" />

        <input type="password" placeholder="Password"
          className="border p-2 w-full mb-3" />

        <select className="border p-2 w-full mb-3">
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
        </select>

        <button className="bg-green-600 text-white p-2 w-full">Signup</button>
      </div>
    </div>
  );
}

export default Signup;
