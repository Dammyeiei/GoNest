import { ArrowLeft, Shield, Phone, Users, Share2, AlertCircle, MapPin, FileText, CheckCircle, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

export function SafetyCenter() {
  const navigate = useNavigate();

  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const emergencyNumbers = [
    {
      name: "ตำรวจ",
      number: "191",
      icon: "🚓",
      description: "แจ้งเหตุฉุกเฉิน อาชญากรรม",
      color: "from-blue-600 to-blue-700",
    },
    {
      name: "ฉุกเฉิน",
      number: "1669",
      icon: "🚑",
      description: "บริการฉุกเฉินทางการแพทย์",
      color: "from-red-600 to-red-700",
    },
  ];

  const safetyFeatures = [
    {
      icon: Users,
      title: "ผู้ติดต่อฉุกเฉิน",
      description: "เพิ่มเบอร์คนรู้จักสำหรับฉุกเฉิน",
      route: "/emergency-contacts",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: Share2,
      title: "แชร์ทริป",
      description: "แชร์ตำแหน่งเรียลไทม์ให้คนใกล้ชิด",
      route: "/share-trip",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: AlertCircle,
      title: "รายงานปัญหา",
      description: "แจ้งเหตุการณ์หรือปัญหาในทริป",
      route: null,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
  ];

  const safetyTips = [
    {
      icon: CheckCircle,
      text: "ตรวจสอบรายละเอียดคนขับและทะเบียนรถก่อนขึ้นรถ",
    },
    {
      icon: CheckCircle,
      text: "แชร์ตำแหน่งและรายละเอียดทริปให้คนใกล้ชิด",
    },
    {
      icon: CheckCircle,
      text: "นั่งที่นั่งหลังและคาดเข็มขัดนิรภัยเสมอ",
    },
    {
      icon: CheckCircle,
      text: "หากรู้สึกไม่ปลอดภัย ขอให้หยุดรถในที่สาธารณะ",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white px-6 pt-12 pb-8 rounded-b-3xl shadow-2xl relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-bold">ศูนย์ความปลอดภัย</h1>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-4">
            <Shield size={32} className="text-white" />
            <div>
              <p className="font-semibold text-lg">คุณปลอดภัยกับเรา</p>
              <p className="text-white/80 text-sm">ระบบรักษาความปลอดภัย 24/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Emergency Numbers */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Phone size={20} className="text-red-600" />
            เบอร์ฉุกเฉิน
          </h2>
          <div className="space-y-3">
            {emergencyNumbers.map((contact) => (
              <button
                key={contact.number}
                onClick={() => handleCall(contact.number)}
                className={`w-full bg-gradient-to-r ${contact.color} text-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98]`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{contact.icon}</span>
                    <div className="text-left">
                      
                      <p className="text-white/90 mb-1 text-[32px]">{contact.number}</p>
                      <p className="text-white/70 text-xs">{contact.description}</p>
                    </div>
                  </div>
                  <Phone size={28} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Safety Features */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Shield size={20} className="text-blue-600" />
            ฟีเจอร์ความปลอดภัย
          </h2>
          <div className="space-y-3">
            {safetyFeatures.map((feature, idx) => (
              <button
                key={idx}
                onClick={() => feature.route ? navigate(feature.route) : alert("กำลังพัฒนาฟีเจอร์นี้")}
                className="w-full bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all border border-gray-100 text-left flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center`}>
                    <feature.icon size={28} className={feature.color} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 mb-1">{feature.title}</p>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FileText size={20} className="text-green-600" />
            เคล็ดลับความปลอดภัย
          </h2>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-200">
            <div className="space-y-4">
              {safetyTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <tip.icon size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700 text-sm leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Location Sharing Info */}
        

        {/* Help Section */}
        <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 text-center">
          <AlertCircle size={48} className="text-gray-400 mx-auto mb-3" />
          <p className="text-gray-800 font-semibold mb-2">ต้องการความช่วยเหลือ?</p>
          <p className="text-gray-600 text-sm mb-4">
            ติดต่อทีมสนับสนุนของเรา 24/7
          </p>
          <button className="w-full bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all">
            ติดต่อฝ่ายสนับสนุน
          </button>
        </div>
      </div>
    </div>
  );
}
