"use server";

import axios from "axios";
import { redirect } from "next/navigation";
import { deleteSession, setSession } from "../_lib/session";

const API_URL = "http://localhost:3001/users";

type UserType = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export const loginAction = async (formData: FormData) => {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  try {
    const response = await axios.get<UserType[]>(API_URL, {
      params: { email, password },
    });

    // json-server returns an ARRAY
    if (!response.data || response.data.length === 0) {
      return { error: "Invalid credentials" };
    }

    const user = response.data[0];

    await setSession({
      id: user.id,
      name: user.name,
      email: user.email,
    });

  } catch (error) {
    console.error("Login error:", error);
    return { error: "Login failed" };
  }

  // ✅ MUST be last line
  redirect("/contact");
};

export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};