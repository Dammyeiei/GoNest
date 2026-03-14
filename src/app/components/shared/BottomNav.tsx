import { Home, Calendar, MessageCircle, User, Bell } from "lucide-react";
import { useNavigate, useLocation } from "react-router";

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 shadow-lg z-50">{/* Added z-50 to ensure navbar is always on top */}
      <div className="flex items-center justify-around max-w-md mx-auto">
        <button
          onClick={() => navigate("/home")}
          className={`flex flex-col items-center gap-1 transition-colors ${
            isActive("/home") ? "text-[#104AB7]" : "text-gray-400"
          }`}
        >
          <Home size={22} />
          <span className="text-xs">หน้าแรก</span>
        </button>
        <button
          onClick={() => navigate("/my-trips")}
          className={`flex flex-col items-center gap-1 transition-colors ${
            isActive("/my-trips") ? "text-[#104AB7]" : "text-gray-400"
          }`}
        >
          <Calendar size={22} />
          <span className="text-xs">ทริป</span>
        </button>
        <button
          onClick={() => navigate("/messages")}
          className={`flex flex-col items-center gap-1 transition-colors ${
            isActive("/messages") ? "text-[#104AB7]" : "text-gray-400"
          }`}
        >
          <MessageCircle size={22} />
          <span className="text-xs">แชท</span>
        </button>
        <button
          onClick={() => navigate("/notifications")}
          className={`flex flex-col items-center gap-1 transition-colors relative ${
            isActive("/notifications") ? "text-[#104AB7]" : "text-gray-400"
          }`}
        >
          <Bell size={22} />
          <span className="text-xs">แจ้งเตือน</span>
          <span className="absolute top-0 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button
          onClick={() => navigate("/profile")}
          className={`flex flex-col items-center gap-1 transition-colors ${
            isActive("/profile") ? "text-[#104AB7]" : "text-gray-400"
          }`}
        >
          <User size={22} />
          <span className="text-xs">โปรไฟล์</span>
        </button>
      </div>
    </div>
  );
}