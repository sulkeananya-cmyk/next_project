import path from "path";
import { UserType } from "../_types/contact";
import { cookies } from "next/headers";

// Set Session Cookie
export const setSession = async (user: UserType) => {
    (await cookies()).set("session", JSON.stringify(user), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
        path: "/", 
    });
};

//get Session Cookie
export const getSession = async (): Promise<UserType | null> => {
    const session = (await cookies()).get("session")?.value;
    if (!session) return null;
    const user = JSON.parse(session);
    return user;
};

//delete Session Cookie
export const deleteSession = async () => {
    const cookieStore = await cookies();
    cookieStore.delete("session");
};