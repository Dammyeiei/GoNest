import { ArrowLeft, MapPin, Send, Clock, Zap, Phone, MoreVertical } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useState } from "react";

export function ChatDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const [showQuickMessages, setShowQuickMessages] = useState(true);

  const quickMessages = [
    "ฉันอยู่ที่ไหน?",
    "กำลังมาถึงแล้ว",
    "รอสักครู่นะ",
    "ขอบคุณค่ะ/ครับ",
  ];

  const messages = [
    {
      id: 1,
      sender: "other",
      text: "สวัสดีครับ ผมออกจากบ้านแล้วนะครับ",
      time: "08:00",
      type: "text",
    },
    {
      id: 2,
      sender: "me",
      text: "สวัสดีค่ะ รอที่สยามเลยนะคะ",
      time: "08:02",
      type: "text",
    },
    {
      id: 3,
      sender: "other",
      text: "ครับ ประมาณ 10 นาทีถึงครับ",
      time: "08:03",
      type: "text",
    },
    {
      id: 4,
      sender: "other",
      type: "location",
      time: "08:05",
    },
    {
      id: 5,
      sender: "me",
      text: "เห็นแล้วค่ะ ขอบคุณค่ะ",
      time: "08:06",
      type: "text",
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message
      setMessage("");
      setShowQuickMessages(false);
    }
  };

  const handleQuickMessage = (text: string) => {
    setMessage(text);
  };

  const handleShareLocation = () => {
    // Handle location sharing
    alert("แชร์ตำแหน่งปัจจุบัน");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 pt-12 pb-4 sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} className="text-gray-800" />
          </button>
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full flex items-center justify-center text-white font-bold">
              ส
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-gray-800">สารา จอห์นสัน</h2>
              <p className="text-xs text-gray-500">ออนไลน์</p>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Phone size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <MoreVertical size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Trip Info Card */}
        
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
          >
            {msg.type === "location" ? (
              <div className="max-w-xs">
                <div className="bg-white rounded-2xl p-3 border border-gray-200 shadow-sm">
                  <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-2 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <MapPin size={32} className="text-blue-600" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin size={14} className="text-gray-500" />
                    <span className="text-gray-700 font-medium">ตำแหน่งปัจจุบัน</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">สยาม, กรุงเทพฯ</p>
                </div>
                <p className="text-xs text-gray-500 mt-1 px-2">{msg.time}</p>
              </div>
            ) : (
              <div className="max-w-xs">
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    msg.sender === "me"
                      ? "bg-[#0c1a3c] text-white"
                      : "bg-white text-gray-800 border border-gray-200"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
                <p
                  className={`text-xs text-gray-500 mt-1 px-2 ${
                    msg.sender === "me" ? "text-right" : "text-left"
                  }`}
                >
                  {msg.time}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Messages */}
      {showQuickMessages && (
        <div className="px-6 py-3 bg-white border-t border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className="text-[#FFC107]" />
            <span className="text-xs font-semibold text-gray-700">ข้อความด่วน</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {quickMessages.map((quick, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickMessage(quick)}
                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-full whitespace-nowrap hover:bg-gray-200 transition-colors border border-gray-200"
              >
                {quick}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-6 py-4 safe-area-bottom">
        <div className="flex items-end gap-3">
          <button
            onClick={handleShareLocation}
            className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors flex-shrink-0"
          >
            <MapPin size={20} className="text-gray-600" />
          </button>
          <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-2xl px-4 py-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="พิมพ์ข้อความ..."
              className="flex-1 bg-transparent outline-none text-gray-800 placeholder:text-gray-500"
            />
            {message.trim() && (
              <button
                onClick={handleSendMessage}
                className="w-10 h-10 flex items-center justify-center bg-[#0c1a3c] rounded-full hover:bg-[#1a2e5a] transition-colors"
              >
                <Send size={18} className="text-white" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
