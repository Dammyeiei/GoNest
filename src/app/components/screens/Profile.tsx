import { Settings, Star, Car, Users, DollarSign, ChevronRight, Shield, Bell, CreditCard, HelpCircle, LogOut, Award, Calendar, TrendingUp, User, Lock, FileText, MessageSquare, Heart, Crown } from "lucide-react";
import { BottomNav } from "../shared/BottomNav";
import { useNavigate } from "react-router";

export function Profile() {
  const navigate = useNavigate();
  
  const stats = [
    { label: "ทริปทั้งหมด", value: "30", icon: Car, color: "from-blue-500 to-blue-600" },
    { label: "คะแนนเฉลี่ย", value: "4.9", icon: Star, color: "from-yellow-500 to-orange-500" },
  ];

  const achievements = [
    { icon: Award, label: "คนขับยอดเยี่ยม", color: "text-yellow-500" },
    { icon: Shield, label: "ขับปลอดภัย", color: "text-green-500" },
    { icon: TrendingUp, label: "คะแนนสูงสุด", color: "text-blue-500" },
  ];

  const accountMenu = [
    { icon: Crown, label: "สมาชิก GoNest", color: "text-yellow-600", badge: "Premium", route: "/my-membership" },
    { icon: User, label: "ข้อมูลส่วนตัว", color: "text-blue-600", badge: null, route: null },
    { icon: Car, label: "รถของฉัน", color: "text-gray-600", badge: null, route: "/my-cars" },
    { icon: CreditCard, label: "การชำระเงิน", color: "text-gray-600", badge: null, route: null },
  ];

  const settingsMenu = [
    { icon: Bell, label: "การแจ้งเตือน", color: "text-gray-600", badge: "3", route: null },
    { icon: Lock, label: "ความเป็นส่วนตัว", color: "text-gray-600", badge: null, route: "/privacy/location" },
    { icon: Shield, label: "ความปลอดภัย", color: "text-gray-600", badge: null, route: "/safety-center" },
  ];

  const supportMenu = [
    { icon: HelpCircle, label: "ช่วยเหลือและสนับสนุน", color: "text-gray-600", badge: null },
    { icon: FileText, label: "ข้อกำหนดและนโยบาย", color: "text-gray-600", badge: null },
    { icon: MessageSquare, label: "ติดต่อเรา", color: "text-gray-600", badge: null },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-24">
      {/* Header with Gradient Background */}
      <div className="bg-gradient-to-br from-[#2F80ED] via-[#1e5cb8] to-[#2F80ED] text-white px-6 pt-12 pb-24 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">โปรไฟล์ของฉัน</h1>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Settings size={24} />
            </button>
          </div>

          {/* Profile Card - โปร่งใส */}
          <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-white/20">
            <div className="flex items-start gap-4 mb-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-[#FFC700] to-[#FFD54F] rounded-2xl flex items-center justify-center text-white font-bold text-4xl shadow-xl text-[#2f80ed]">
                  ส
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-1">สารา จอห์นสัน</h2>
                <div className="flex items-center gap-2 mb-3">
                  <Star size={16} className="text-[#FFC700] fill-[#FFC700]" />
                  <span className="font-semibold text-white">4.9</span>
                  <span className="text-white/80">• 30 ทริป</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-md flex items-center gap-1">
                    <Crown size={12} />
                    GoNest Premium
                  </span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-white/30 flex items-center gap-1">
                    <Shield size={12} />
                    ยืนยันตัวตน
                  </span>
                </div>
              </div>
            </div>

            <button className="w-full py-3.5 bg-gradient-to-r from-[#FFC700] to-[#FFD54F] text-[#0c1a3c] rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]">
              แก้ไขโปรไฟล์
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards - Overlapping header */}
      <div className="px-6 -mt-16 relative z-20 mb-6">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:scale-[1.02]">
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 shadow-md`}>
                <stat.icon size={24} className="text-white" />
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="px-6 mb-6">
        
        <div className="grid grid-cols-3 gap-3">
          {achievements.map((achievement, idx) => (
            <div key={idx} className="text-center">
              <achievement.icon size={32} className={`${achievement.color} mx-auto mb-2`} />
              <p className="text-xs text-gray-700 font-medium leading-tight">{achievement.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Account Section */}
      <div className="px-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-500 mb-3 px-2">บัญชีของฉัน</h3>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          {accountMenu.map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                idx !== accountMenu.length - 1 ? "border-b border-gray-100" : ""
              }`}
              onClick={() => item.route && navigate(item.route)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                  <item.icon size={20} className={item.color} />
                </div>
                <span className="text-gray-800 font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={20} className="text-gray-400" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Settings Section */}
      <div className="px-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-500 mb-3 px-2">การตั้งค่า</h3>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          {settingsMenu.map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                idx !== settingsMenu.length - 1 ? "border-b border-gray-100" : ""
              }`}
              onClick={() => item.route && navigate(item.route)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                  <item.icon size={20} className={item.color} />
                </div>
                <span className="text-gray-800 font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={20} className="text-gray-400" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Support Section */}
      <div className="px-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-500 mb-3 px-2">ช่วยเหลือและสนับสนุน</h3>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          {supportMenu.map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                idx !== supportMenu.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                  <item.icon size={20} className={item.color} />
                </div>
                <span className="text-gray-800 font-medium">{item.label}</span>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-6 mb-6">
        <button 
          onClick={() => navigate("/")}
          className="w-full bg-white rounded-2xl p-4 shadow-md border border-red-200 flex items-center justify-center gap-2 text-red-600 font-semibold hover:bg-red-50 transition-all transform hover:scale-[1.02]"
        >
          <LogOut size={20} />
          ออกจากระบบ
        </button>
      </div>

      <BottomNav />
    </div>
  );
}