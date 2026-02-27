"use client";

import { logoutAction } from "../actions/auth";

const LogoutButton = () => {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors"
      >
        Logout
      </button>
    </form>
  );
};

export default LogoutButton;
