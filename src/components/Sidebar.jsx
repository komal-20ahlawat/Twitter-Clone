import { Home, User, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <div className="w-64 p-4 hidden md:block">
      <h1 className="text-3xl font-bold mb-6">X</h1>

      <nav className="space-y-4">
        <div className="flex items-center gap-3 hover:bg-gray-900 p-2 rounded cursor-pointer">
          <Home /> Home
        </div>

        <div className="flex items-center gap-3 hover:bg-gray-900 p-2 rounded cursor-pointer">
          <User /> Profile
        </div>

        <div
          onClick={logout}
          className="flex items-center gap-3 hover:bg-gray-900 p-2 rounded cursor-pointer"
        >
          <LogOut /> Logout
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
