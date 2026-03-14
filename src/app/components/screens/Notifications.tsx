import { Car, MessageCircle, DollarSign, Star } from "lucide-react";
import { useNavigate } from "react-router";
import { BottomNav } from "../shared/BottomNav";

export function Notifications() {
  const navigate = useNavigate();

  const notifications = [
    {
      id: 1,
      type: "booking",
      icon: Car,
      title: "การจองใหม่",
      message: "ไมเคิล เฉิน จองที่นั่งในทริปของคุณ",
      time: "5 นาทีที่แล้ว",
      unread: true,
    },
    {
      id: 2,
      type: "message",
      icon: MessageCircle,
      title: "ข้อความใหม่",
      message: "สารา จอห์นสัน ส่งข้อความถึงคุณ",
      time: "1 ชั่วโมงที่แล้ว",
      unread: true,
    },
    {
      id: 3,
      type: "payment",
      icon: DollarSign,
      title: "การชำระเงินสำเร็จ",
      message: "คุณได้รับเงิน ฿20 จากทริปล่าสุด",
      time: "2 ชั่วโมงที่แล้ว",
      unread: true,
    },
    {
      id: 4,
      type: "review",
      icon: Star,
      title: "รีวิวใหม่",
      message: "คุณได้รับรีวิว 5 ดาวจากผู้โดยสาร",
      time: "เมื่อวาน",
      unread: false,
    },
    {
      id: 5,
      type: "booking",
      icon: Car,
      title: "ทริปถูกยกเลิก",
      message: "ทริปไปซอยคชพลถูกยกเลิกโดยคนขับ",
      time: "เมื่อวาน",
      unread: false,
    },
  ];

  const getIconColor = (type: string) => {
    switch (type) {
      case "booking":
        return "bg-[#2F80ED]";
      case "message":
        return "bg-[#FFC700]";
      case "payment":
        return "bg-green-500";
      case "review":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2F80ED] via-[#1e5cb8] to-[#2F80ED] text-white px-6 pt-12 pb-6 rounded-b-[32px] shadow-xl relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 mb-2">
          <h1 className="text-2xl font-bold">การแจ้งเตือน</h1>
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-6 py-6">
        <div className="space-y-3">
          {notifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <div
                key={notification.id}
                className={`bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all ${
                  notification.unread ? "border-l-4 border-l-[#2F80ED]" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`${getIconColor(
                      notification.type
                    )} w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-gray-800">
                        {notification.title}
                      </h3>
                      {notification.unread && (
                        <div className="w-2 h-2 bg-[#2F80ED] rounded-full"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400">{notification.time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}