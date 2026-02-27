"use client";

import React from "react";
import { loginAction } from "@/app/actions/auth";

const LoginForm = () => {
  const [error, setError] = React.useState<string | null>(null);

  const handleLogin = async (formData: FormData) => {
    const result = await loginAction(formData);

    if (result?.error) {
      setError(result.error);
    }
  };

  return (
    <form action={handleLogin} className="space-y-4">
      {error && <p className="text-red-600">{error}</p>}

      <input name="email" type="email" required className="border p-2 w-full" />
      <input name="password" type="password" required className="border p-2 w-full" />

      <button className="bg-blue-600 text-white p-2 w-full">
        Login
      </button>
    </form>
  );
};

export default LoginForm;