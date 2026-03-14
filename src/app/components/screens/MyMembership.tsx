import { Crown, Star, Gift, Bell, Ticket, ArrowLeft, Zap, TrendingUp, Award } from "lucide-react";
import { useNavigate } from "react-router";

export function MyMembership() {
  const navigate = useNavigate();

  // Mock user membership data
  const membership = {
    plan: "premium", // "premium" or null
    planName: "GoNest Premium",
    tripsCompleted: 3,
    tripsRequired: 5,
    discountsEarned: 2,
    discountsAvailable: 1,
    expiryDate: "15 เม.ย. 2569",
    notifications: true,
    totalTrips: 8, // Total trips for tier calculation
  };

  // Calculate tier
  const getTier = (trips: number) => {
    if (trips >= 31) return { name: "Gold", color: "from-yellow-400 to-yellow-600", bgColor: "from-yellow-50 to-yellow-100", borderColor: "border-yellow-300", initial: "G" };
    if (trips >= 11) return { name: "Silver", color: "from-gray-300 to-gray-500", bgColor: "from-gray-50 to-gray-100", borderColor: "border-gray-300", initial: "S" };
    return { name: "Bronze", color: "from-orange-400 to-orange-600", bgColor: "from-orange-50 to-orange-100", borderColor: "border-orange-200", initial: "B" };
  };

  const currentTier = getTier(membership.totalTrips);
  const progress = (membership.tripsCompleted / membership.tripsRequired) * 100;

  const benefits = [
    {
      icon: Zap,
      title: "สะสมแต้มการเดินทาง",
      description: `${membership.tripsCompleted}/${membership.tripsRequired} ทริป`,
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Gift,
      title: "ส่วนลดที่มีอยู่",
      description: `${membership.discountsAvailable} คูปอง 10฿`,
      color: "from-green-500 to-green-600",
    },
    {
      icon: Ticket,
      title: "ส่วนลดที่ใช้ไปแล้ว",
      description: `${membership.discountsEarned} ครั้ง`,
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Bell,
      title: "การแจ้งเตือนพิเศษ",
      description: "เปิดใช้งาน",
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2F80ED] via-[#104AB7] to-[#0c1a3c] text-white px-6 pt-12 pb-32 relative overflow-hidden rounded-b-3xl">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <button
            onClick={() => navigate("/profile")}
            className="mb-6 p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <ArrowLeft size={24} />
          </button>

          <h1 className="text-3xl font-bold mb-2">สมาชิกของฉัน</h1>
          <p className="text-white/80 text-sm">จัดการแพ็กเกจและสิทธิประโยชน์</p>
        </div>
      </div>

      {/* Membership Card */}
      <div className="px-6 -mt-20 relative z-20 mb-6">
        <div className="bg-gradient-to-br from-yellow-500 via-orange-500 to-pink-600 rounded-3xl p-6 shadow-2xl text-white relative overflow-hidden">
          {/* Decorative pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Crown size={24} className="text-white" />
                  <span className="text-sm font-medium text-white/90">สมาชิก</span>
                </div>
                <h2 className="text-3xl font-bold mb-1">{membership.planName}</h2>
                <p className="text-white/80 text-sm">ใช้งานได้ถึง {membership.expiryDate}</p>
              </div>
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                <Crown size={28} className="text-white" />
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">ความคืบหน้าสะสมแต้ม</span>
                <span className="text-sm font-bold">{membership.tripsCompleted}/{membership.tripsRequired} ทริป</span>
              </div>
              <div className="w-full bg-white/30 rounded-full h-3 mb-2">
                <div
                  className="bg-white h-3 rounded-full transition-all shadow-lg"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-xs text-white/80">
                เหลืออีก {membership.tripsRequired - membership.tripsCompleted} ทริปเพื่อรับส่วนลด 10฿
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Membership Tier */}
      <div className="px-6 mb-6">
        <div className={`bg-gradient-to-r ${currentTier.bgColor} rounded-2xl p-5 shadow-lg border-2 ${currentTier.borderColor}`}>
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-16 h-16 bg-gradient-to-br ${currentTier.color} rounded-2xl flex items-center justify-center shadow-lg`}>
              <Award size={32} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-600 mb-1">ระดับสมาชิกของคุณ</p>
              <h3 className="text-2xl font-bold text-gray-900">{currentTier.name}</h3>
              <p className="text-sm text-gray-600">{membership.totalTrips} ทริปที่สำเร็จ</p>
            </div>
          </div>
          
          {/* Tier Progress */}
          <div className="bg-white/60 rounded-xl p-3 border border-gray-200/50">
            <div className="flex justify-between text-xs text-gray-700 mb-2">
              <span className="font-medium">Bronze (0-10)</span>
              <span className="font-medium">Silver (11-30)</span>
              <span className="font-medium">Gold (31+)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`bg-gradient-to-r ${currentTier.color} h-2 rounded-full transition-all`}
                style={{ width: `${Math.min((membership.totalTrips / 31) * 100, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {membership.totalTrips < 31 
                ? `เหลืออีก ${membership.totalTrips < 11 ? 11 - membership.totalTrips : 31 - membership.totalTrips} ทริปเพื่อขึ้นระดับถัดไป` 
                : "คุณอยู่ในระดับสูงสุดแล้ว!"}
            </p>
          </div>
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="px-6 mb-6">
        <h3 className="font-bold text-lg text-gray-900 mb-4">สิทธิประโยชน์</h3>
        <div className="grid grid-cols-2 gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-3 shadow-md`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">{benefit.title}</h4>
                <p className="text-xs text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Available Discounts */}
      {membership.discountsAvailable > 0 && (
        <div className="px-6 mb-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4">คูปองส่วนลดของคุณ</h3>
          <div className="space-y-3">
            {Array.from({ length: membership.discountsAvailable }).map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-5 shadow-lg border-2 border-dashed border-[#FFC700] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#FFC700]/10 to-[#FFD54F]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#FFC700] to-[#FFD54F] rounded-2xl flex items-center justify-center shadow-lg">
                    <Ticket size={32} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#0c1a3c] mb-1">
                      ส่วนลด ฿10
                    </h4>
                    <p className="text-sm text-gray-600">ใช้ได้ทันทีในทริปถัดไป</p>
                  </div>
                  <button className="px-4 py-2 bg-gradient-to-r from-[#2F80ED] to-[#0c1a3c] text-white rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all">
                    ใช้เลย
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Premium Features */}
      {membership.plan === "premium" && (
        <div className="px-6 mb-6">
          <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-5 border-2 border-orange-200 shadow-lg">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                <Bell size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">การแจ้งเตือนพิเศษ</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  คุณจะได้รับการแจ้งเตือนทันทีเมื่อมีทริปใหม่ที่ตรงกับเส้นทางที่ใกล้เคียงกับที่คุณสนใจ
                </p>
              </div>
              <div className="w-12 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full relative cursor-pointer shadow-md">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
            
            
          </div>
        </div>
      )}

      {/* Upgrade/Manage */}
      <div className="px-6">
        <button
          onClick={() => navigate("/membership")}
          className="w-full py-4 bg-white text-gray-900 rounded-2xl font-bold shadow-lg border-2 border-gray-200 hover:shadow-xl transition-all"
        >
          เปลี่ยนแพ็กเกจ
        </button>
      </div>
    </div>
  );
}