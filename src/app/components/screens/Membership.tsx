import { Crown, Star, Zap, Bell, Gift, Check, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

export function Membership() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<"premium" | null>(null);

  const plans = [
    {
      id: "premium" as const,
      name: "GoNest Premium",
      icon: Crown,
      gradient: "from-yellow-500 via-orange-500 to-pink-600",
      price: "฿79/เดือน",
      popular: true,
      features: [
        "สะสมแต้มการเดินทาง",
        "ครบ 5 ครั้ง รับส่วนลด 10 บาท",
        "🔔 การแจ้งเตือนพิเศษ",
        "แจ้งเตือนทันทีเมื่อมีทริปใหม่ตรงเส้นทางที่ใกล้เคียง",
        "ระบบ Membership Tiers (Bronze, Silver, Gold)",
        "สิทธิพิเศษเพิ่มตามระดับของคุณ",
      ],
    },
  ];

  const handleSubscribe = (planId: "premium") => {
    setSelectedPlan(planId);
    // Simulate subscription
    setTimeout(() => {
      navigate("/my-membership");
    }, 1000);
  };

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

          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-gradient-to-br from-[#FFC700] to-[#FFD54F] rounded-2xl flex items-center justify-center shadow-lg">
              <Crown size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Membership</h1>
              <p className="text-white/80 text-sm">อัพเกรดประสบการณ์การเดินทางของคุณ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="px-6 -mt-20 relative z-20 space-y-5">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl p-6 shadow-xl border-2 transition-all relative overflow-hidden ${
                plan.popular ? "border-[#FFC700]" : "border-gray-100"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-[#FFC700] to-[#FFD54F] text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl rounded-tr-2xl">
                  แนะนำ
                </div>
              )}

              {/* Plan Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${plan.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <Icon size={32} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                  <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#0c1a3c]">
                    {plan.price}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-5 h-5 bg-gradient-to-br ${plan.gradient} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Check size={12} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{feature}</p>
                  </div>
                ))}
              </div>

              {/* Subscribe Button */}
              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={selectedPlan === plan.id}
                className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all transform hover:scale-105 disabled:scale-100 disabled:opacity-50 bg-gradient-to-r ${plan.gradient}`}
              >
                {selectedPlan === plan.id ? "กำลังดำเนินการ..." : "สมัครเลย"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Membership Tiers Section */}
      <div className="px-6 mt-8 mb-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <Star size={20} className="text-[#FFC700]" />
            Membership Tiers
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            สะสมทริปเพื่อปลดล็อกระดับสมาชิกและสิทธิพิเศษเพิ่มเติม
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                B
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 text-sm">Bronze</p>
                <p className="text-xs text-gray-600">0-10 ทริป</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-300">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                S
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 text-sm">Silver</p>
                <p className="text-xs text-gray-600">11-30 ทริป</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl border border-yellow-300">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                G
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 text-sm">Gold</p>
                <p className="text-xs text-gray-600">31+ ทริป • สิทธิพิเศษสูงสุด</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <Gift size={20} className="text-[#2F80ED]" />
            ประโยชน์ของการเป็นสมาชิก
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Zap size={16} className="text-[#FFC700] mt-0.5" />
              <p className="text-sm text-gray-600">สะสมแต้มทุกการเดินทางเพื่อรับส่วนลด 10 บาท</p>
            </div>
            <div className="flex items-start gap-3">
              <Bell size={16} className="text-[#2F80ED] mt-0.5" />
              <p className="text-sm text-gray-600">รับการแจ้งเตือนทริปใหม่ที่ตรงกับเส้นทางของคุณ</p>
            </div>
            <div className="flex items-start gap-3">
              <Star size={16} className="text-orange-500 mt-0.5" />
              <p className="text-sm text-gray-600">ปลดล็อกระดับสมาชิกและสิทธิพิเศษเพิ่มเติม</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}