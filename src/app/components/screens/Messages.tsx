import { Search, Star } from "lucide-react";
import { BottomNav } from "../shared/BottomNav";
import { useNavigate } from "react-router";

export function Messages() {
  const navigate = useNavigate();
  
  const conversations = [
    {
      id: 1,
      name: "สารา จอห์นสัน",
      lastMessage: "พบกันตอน 8 โมงเช้าพรุ่งนี้นะคะ!",
      time: "2 ชม. ที่แล้ว",
      unread: 2,
      avatar: "ส",
      rating: 4.9,
    },
    {
      id: 2,
      name: "ไมเคิล เฉิน",
      lastMessage: "ขอบคุณสำหรับการเดินทางค่ะ!",
      time: "1 วัน ที่แล้ว",
      unread: 0,
      avatar: "ไ",
      rating: 4.8,
    },
    {
      id: 3,
      name: "เอ็มม่า เดวิส",
      lastMessage: "เจอกันที่สถานีได้ไหมคะ?",
      time: "2 วัน ที่แล้ว",
      unread: 1,
      avatar: "เ",
      rating: 5.0,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-24">
      {/* Header */}
      <div className="text-white px-6 pt-12 pb-6 rounded-b-3xl bg-gradient-to-br from-[#2F80ED] via-[#1e5cb8] to-[#2F80ED] relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-4">ข้อความ</h1>

          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="ค้นหาการสนทนา..."
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-2xl outline-none text-white placeholder:text-white/60 backdrop-blur-sm"
            />
          </div>
        </div>
      </div>

      {/* Conversations */}
      <div className="px-6 py-4">
        {conversations.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-gray-400" />
            </div>
            <p className="text-gray-600 font-medium">ยังไม่มีข้อความ</p>
            <p className="text-sm text-gray-500 mt-1">
              เริ่มแชทกับคนขับหรือผู้โดยสาร
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => navigate(`/chat/${conv.id}`)}
                className="bg-white rounded-2xl p-4 border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {conv.avatar}
                    </div>
                    {conv.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {conv.unread}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-800">{conv.name}</h3>
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-[#FFC107] fill-[#FFC107]" />
                          <span className="text-xs text-gray-600">{conv.rating}</span>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{conv.time}</span>
                    </div>
                    <p
                      className={`text-sm truncate ${
                        conv.unread > 0
                          ? "text-gray-800 font-medium"
                          : "text-gray-600"
                      }`}
                    >
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}