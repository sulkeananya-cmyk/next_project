import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { getSession } from "@/app/_lib/session";

const Navbar = async () => {
  const session = await getSession();

  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-gray-600">
          Contact Manager
        </Link>

        <div className="flex items-center space-x-4">
          {session ? (
            <>
              <Link href="/contact" className="hover:text-gray-600">
                Contact
              </Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-gray-600">
                Login
              </Link>
              <Link href="/register" className="hover:text-gray-600">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;