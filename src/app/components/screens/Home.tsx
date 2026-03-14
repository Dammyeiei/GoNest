import { Search, MapPin, Star, Plus, Car, Clock, Bell, Users, TrendingUp, Zap, Calendar, ShieldAlert, X, Phone, MessageCircle, Navigation, ArrowRight, UserPlus, Route, Bike, Database } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { BottomNav } from "../shared/BottomNav";
import logoImage from "../../../assets/f24305028b78b4f880bdde43fac5ac17d093cbd2.png";

export function Home() {
  const navigate = useNavigate();
  const [showTripDetailsModal, setShowTripDetailsModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-32">{/* Added more padding-bottom for navbar */}
      {/* Header with Gradient Background */}
      <div className="bg-gradient-to-br from-[#2F80ED] via-[#1e5cb8] to-[#2F80ED] text-white px-6 pt-12 pb-32 relative overflow-hidden rounded-b-[32px]">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-bold text-3xl mb-1">สวัสดี สารา 👋</h2>
              <p className="text-white/70 text-sm">วันนี้จะเดินทางไปไหน?</p>
            </div>
            {/* SOS Emergency Button */}
            <button 
              onClick={() => navigate("/safety-center")}
              className="relative p-3 backdrop-blur-sm rounded-2xl hover:bg-red-700 transition-all shadow-lg bg-[#d82727]"
            >
              <ShieldAlert size={22} />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* Card 1: โพสต์ทริป */}
            <button
              onClick={() => navigate("/driver-setup")}
              className="w-full bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] text-left relative overflow-hidden group"
            >
              {/* Decorative gradient background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFC107]/20 to-[#FFD54F]/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative z-10 flex items-center gap-4">
                {/* Icon Circle */}
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <UserPlus size={28} className="text-white" strokeWidth={2.5} />
                </div>
                
                {/* Text Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">โพสต์ทริป</h3>
                  <p className="text-sm text-gray-600">เสนอที่นั่งว่างให้เพื่อนร่วมทาง</p>
                </div>
                
                {/* Arrow Icon */}
                <ArrowRight size={24} className="text-gray-400 group-hover:text-[#FFC107] group-hover:translate-x-1 transition-all" />
              </div>
            </button>

            {/* Card 2: หาทริป */}
            <button
              onClick={() => navigate("/search")}
              className="w-full bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] text-left relative overflow-hidden group"
            >
              {/* Decorative gradient background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2F80ED]/20 to-[#1e5cb8]/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative z-10 flex items-center gap-4">
                {/* Icon Circle */}
                <div className="w-16 h-16 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Car size={28} className="text-white" strokeWidth={2.5} />
                </div>
                
                {/* Text Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">หาทริป</h3>
                  <p className="text-sm text-gray-600">ค้นหารถที่ไปเส้นทางเดียวกัน</p>
                </div>
                
                {/* Arrow Icon */}
                <ArrowRight size={24} className="text-gray-400 group-hover:text-[#2F80ED] group-hover:translate-x-1 transition-all" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Trip Card - Overlapping header */}
      <div className="px-6 -mt-20 relative z-20 mb-6 space-y-4">
        <div className="bg-gradient-to-br from-white via-white to-blue-50 rounded-3xl p-6 shadow-2xl border-2 border-blue-100 relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFC107]/10 to-[#2F80ED]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#2F80ED]/10 to-[#FFC107]/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-2xl flex items-center justify-center shadow-lg">
                  <Calendar size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">ทริปถัดไป</h3>
                  <p className="text-xs text-gray-500">มีนาคม 15, 2026</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="px-3 py-1.5 bg-gradient-to-r from-green-400 to-green-500 text-white text-xs font-bold rounded-full shadow-md">
                  พรุ่งนี้
                </span>
                <span className="text-xs text-gray-500">เหลือ 18 ชม.</span>
              </div>
            </div>

            {/* Route with enhanced design */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 mb-4 border border-gray-200 shadow-inner">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full shadow-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 font-medium">จุดขึ้นรถ</p>
                    <p className="font-bold text-gray-900 text-base">หอใน</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-200">
                    <Clock size={14} className="text-[#2F80ED]" />
                    <span className="text-sm font-bold text-gray-900">08:00 น.</span>
                  </div>
                </div>
                
                <div className="ml-2.5 flex items-center gap-3">
                  <div className="border-l-2 border-dashed border-gray-400 h-8"></div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Car size={14} className="text-gray-400" />
                    <span>~10 นาที</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-full shadow-lg flex items-center justify-center">
                    <MapPin size={12} className="text-white" fill="white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 font-medium">จุดลงรถ</p>
                    <p className="font-bold text-gray-900 text-base">ซอยคชพล</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-200">
                    <Clock size={14} className="text-[#2F80ED]" />
                    <span className="text-sm font-bold text-gray-900">08:10 น.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Driver info with price */}
            <div className="flex items-center justify-between pt-4 border-t-2 border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg relative">
                  ส
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <p className="font-bold text-gray-900">สารา จอห์นสัน <span className="text-gray-500 font-normal">(คุณ)</span></p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-[#FFC107] fill-[#FFC107]" />
                      <span className="text-xs font-semibold text-gray-700">4.9</span>
                    </div>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Car size={12} className="text-gray-500" />
                      Tesla Model 3
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 mb-0.5">ราคา</p>
                <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8]">฿30</p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button 
                onClick={() => setShowTripDetailsModal(true)}
                className="py-3 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-800 rounded-xl font-semibold text-sm border border-gray-300 hover:border-[#2F80ED] hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
              >
                <Users size={16} />
                ดูรายละเอียด
              </button>
              <button 
                onClick={() => navigate("/active-trip/1")}
                className="py-3 bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Navigation size={16} />
                เริ่มทริป
              </button>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />

      {/* Trip Details Modal */}
      {showTripDetailsModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center px-6">{/* Increased z-index to 60 to be above navbar */}
          <div 
            className="absolute inset-0" 
            onClick={() => setShowTripDetailsModal(false)}
          ></div>
          
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden">
            {/* Header with gradient */}
            <div className="bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] px-6 pt-6 pb-8 text-white relative">
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setShowTripDetailsModal(false)}
                  className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <h3 className="text-xl font-bold mb-1">รายละเอียดทริป</h3>
              <p className="text-white/80 text-sm">มีนาคม 15, 2026 • 08:00 น.</p>
            </div>

            <div className="px-6 py-6 space-y-5 max-h-[60vh] overflow-y-auto">
              {/* Driver Information */}
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-4 border border-yellow-200">
                <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <Car size={16} className="text-[#FFC107]" />
                  ข้อมูลคนขับ
                </h4>
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg relative">
                    ส
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-3 border-white flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-gray-900 text-lg">สารา จอห์นสัน</h5>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg">
                        <Star size={14} className="text-[#FFC107] fill-[#FFC107]" />
                        <span className="text-sm font-bold text-gray-800">4.9</span>
                      </div>
                      <span className="text-xs text-gray-500">156 ทริป</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        👩 หญิง
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vehicle Details */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-200">
                <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <Car size={16} className="text-[#2F80ED]" />
                  ข้อมูลรถ
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">รุ่นรถ</span>
                    <span className="text-sm font-bold text-gray-900">Tesla Model 3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">สี</span>
                    <span className="text-sm font-bold text-gray-900">ขาวมุก</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ทะเบียน</span>
                    <span className="text-sm font-bold text-gray-900">กก-1234 กทม</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ที่นั่งทั้งหมด</span>
                    <span className="text-sm font-bold text-gray-900">4 ที่นั่ง</span>
                  </div>
                </div>
              </div>

              {/* Trip Preferences */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
                <h4 className="text-sm font-bold text-gray-700 mb-3">ข้อกำหนดการเดินทาง</h4>
                <div className="flex flex-wrap gap-2">
                  {["ห้ามสูบบุหรี่", "มีแอร์", "เปิดเพลงได้", "มี WiFi"].map((pref) => (
                    <span
                      key={pref}
                      className="px-3 py-1.5 bg-white text-gray-700 text-xs font-medium rounded-full border border-gray-300"
                    >
                      ✓ {pref}
                    </span>
                  ))}
                </div>
              </div>

              {/* Passenger List */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
                <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <Users size={16} className="text-[#2F80ED]" />
                  ผู้โดยสาร (2/4 ที่นั่ง)
                </h4>
                <div className="space-y-2">
                  {[
                    { name: "วิชญา สมใจ", pickup: "หอใน", matchPercentage: 98 },
                    { name: "มานี ดีใจ", pickup: "หอใน", matchPercentage: 95 },
                  ].map((passenger, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-full flex items-center justify-center text-white font-bold">
                        {passenger.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-sm mb-1">{passenger.name}</p>
                        <p className="text-xs text-gray-500">📍 {passenger.pickup}</p>
                      </div>
                      <div className="flex gap-1">
                        <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                          <Phone size={14} className="text-gray-700" />
                        </button>
                        <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                          <MessageCircle size={14} className="text-gray-700" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Summary */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-200">
                <h4 className="text-sm font-bold text-gray-700 mb-3">สรุปค่าใช้จ่าย</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ค่าโดยสาร (1 ที่)</span>
                    <span className="text-sm font-bold text-gray-900">฿30</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ส่วนลดสมาชิก</span>
                    <span className="text-sm font-bold text-green-600">-฿0</span>
                  </div>
                  <div className="h-px bg-gray-300 my-2"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-gray-900">ยอดรวม</span>
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8]">
                      ฿30
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions - Removed */}
          </div>
        </div>
      )}
    </div>
  );
}