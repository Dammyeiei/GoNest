import { ArrowLeft, Navigation, Phone, MessageCircle, MapPin, Clock, AlertCircle, Share2, Shield } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useState } from "react";
import { SOSFloatingButton } from "../shared/SOSFloatingButton";

export function TripTracking() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const tripProgress = 45;
  const currentSpeed = 85;
  const eta = "10:30 น.";
  const distance = "110 กม.";

  const handleSOS = () => {
    setShowSOSModal(true);
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleCallDriver = () => {
    // Handle call
    alert("กำลังโทรหาคนขับ...");
  };

  const handleMessageDriver = () => {
    navigate("/chat/1");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Map Area */}
      <div className="flex-1 bg-gradient-to-br from-blue-100 to-blue-200 relative">
        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 px-6 pt-12 pb-4 bg-gradient-to-b from-black/50 to-transparent z-10">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/my-trips")}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
            >
              <ArrowLeft size={20} className="text-gray-800" />
            </button>
            <div className="bg-green-500 px-4 py-2 rounded-full shadow-lg">
              <span className="text-white font-semibold text-sm">กำลังเดินทาง</span>
            </div>
            <button
              onClick={handleShare}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
            >
              <Share2 size={20} className="text-gray-800" />
            </button>
          </div>
        </div>

        {/* Map Mockup with Real-time Elements */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Route Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M 100 100 Q 200 150 300 200 T 500 350"
              stroke="#0c1a3c"
              strokeWidth="4"
              fill="none"
              strokeDasharray="10,5"
              opacity="0.3"
            />
          </svg>

          {/* Starting Point */}
          <div className="absolute top-1/4 left-1/4">
            <div className="w-4 h-4 bg-[#FFC107] rounded-full border-4 border-white shadow-lg"></div>
          </div>

          {/* Current Car Position */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative animate-pulse">
              {/* Pulse effect */}
              <div className="absolute inset-0 bg-blue-500 rounded-full opacity-25 animate-ping"></div>
              {/* Car icon */}
              <div className="relative w-16 h-16 bg-[#0c1a3c] rounded-full border-4 border-white shadow-2xl flex items-center justify-center">
                <Navigation size={28} className="text-white rotate-45" />
              </div>
              {/* Speed indicator */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
                <span className="text-xs font-bold text-gray-800">{currentSpeed} km/h</span>
              </div>
            </div>
          </div>

          {/* Destination Point */}
          <div className="absolute bottom-1/3 right-1/4">
            <div className="w-4 h-4 bg-red-500 rounded-full border-4 border-white shadow-lg"></div>
          </div>

          {/* Distance to destination indicator */}
          <div className="absolute top-1/3 right-1/3 bg-white px-3 py-2 rounded-lg shadow-lg">
            <p className="text-xs text-gray-600">เหลืออีก</p>
            <p className="text-sm font-bold text-gray-800">{distance}</p>
          </div>
        </div>

        {/* SOS Button */}
        <div className="absolute bottom-24 right-6 z-10">
          <button
            onClick={handleSOS}
            className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-red-600 transition-all transform hover:scale-110 animate-pulse"
          >
            <AlertCircle size={32} className="text-white" />
          </button>
          <p className="text-center text-xs font-bold text-red-600 mt-2 bg-white/90 px-2 py-1 rounded-full">
            SOS
          </p>
        </div>

        {/* ETA Card */}
        <div className="absolute bottom-4 left-6 right-6 bg-white rounded-2xl p-4 shadow-xl z-10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock size={20} className="text-[#FFC107]" />
              <div>
                <p className="text-xs text-gray-600">เวลาถึงโดยประมาณ</p>
                <p className="text-xl font-bold text-[#0c1a3c]">{eta}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-600">ความคืบหน้า</p>
              <p className="text-lg font-bold text-green-600">{tripProgress}%</p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
            <div
              className="bg-[#FFC107] h-2 rounded-full transition-all"
              style={{ width: `${tripProgress}%` }}
            ></div>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>กรุงเทพฯ</span>
            <span>พัทยา</span>
          </div>
        </div>
      </div>

      {/* Driver Info Panel */}
      <div className="bg-white rounded-t-3xl px-6 py-6 shadow-2xl">
        {/* Driver Info */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
            ส
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-800">สารา จอห์นสัน</h3>
            <p className="text-sm text-gray-600">Tesla Model 3 • ขาว</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <span className="text-[#FFC107]">⭐</span>
                <span className="text-sm font-semibold text-gray-800">4.9</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-600">127 ทริป</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <button
              onClick={handleCallDriver}
              className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
            >
              <Phone size={20} className="text-white" />
            </button>
            <button
              onClick={handleMessageDriver}
              className="w-12 h-12 bg-[#0c1a3c] rounded-full flex items-center justify-center shadow-lg hover:bg-[#1a2e5a] transition-colors"
            >
              <MessageCircle size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Trip Details */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <MapPin size={16} className="text-gray-500" />
              <span className="text-xs text-gray-600">จุดขึ้นรถ</span>
            </div>
            <p className="font-semibold text-gray-800">สยาม</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <MapPin size={16} className="text-gray-500" />
              <span className="text-xs text-gray-600">จุดลงรถ</span>
            </div>
            <p className="font-semibold text-gray-800">หาดจอมเทียน</p>
          </div>
        </div>
      </div>

      {/* SOS Modal */}
      {showSOSModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 text-center mb-2">
              ขอความช่วยเหลือฉุกเฉิน
            </h2>
            <p className="text-sm text-gray-600 text-center mb-6">
              เราจะแจ้งเจ้าหน้าที่และแชร์ตำแหน่งของคุณให้กับผู้ติดต่อฉุกเฉิน
            </p>
            <div className="space-y-3">
              <button className="w-full bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors">
                โทรหาเจ้าหน้าที่ (191)
              </button>
              <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition-colors">
                แจ้งเตือนผู้ติดต่อฉุกเฉิน
              </button>
              <button
                onClick={() => setShowSOSModal(false)}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
              >
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Share2 size={32} className="text-blue-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 text-center mb-2">
              แชร์สถานะการเดินทาง
            </h2>
            <p className="text-sm text-gray-600 text-center mb-6">
              เพื่อนและครอบครัวของคุณจะเห็นตำแหน่งแบบเรียลไทม์และเวลาถึงโดยประมาณ
            </p>
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">💬</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">แชร์ผ่าน Line</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">📱</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">ส่ง SMS</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🔗</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">คัดลอกลิงก์</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowShareModal(false)}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
            >
              ปิด
            </button>
          </div>
        </div>
      )}
      <SOSFloatingButton />
    </div>
  );
}