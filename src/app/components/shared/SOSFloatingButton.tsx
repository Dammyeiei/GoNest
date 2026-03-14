import { useState } from "react";
import { ShieldAlert, X, Phone, Share2, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";

export function SOSFloatingButton() {
  const navigate = useNavigate();
  const [showSOSMenu, setShowSOSMenu] = useState(false);

  const emergencyContacts = [
    {
      name: "ตำรวจ",
      number: "191",
      icon: "🚓",
      color: "from-blue-600 to-blue-700",
    },
    {
      name: "ฉุกเฉิน",
      number: "1669",
      icon: "🚑",
      color: "from-red-600 to-red-700",
    },
  ];

  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const handleShareLocation = () => {
    // In real app, this would share actual location
    if (navigator.share) {
      navigator.share({
        title: "ตำแหน่งฉุกเฉินจาก GoNest",
        text: "ฉันต้องการความช่วยเหลือ กำลังอยู่ที่...",
        url: window.location.href,
      }).catch(() => {
        alert("แชร์ตำแหน่ง: 13.7563° N, 100.5018° E");
      });
    } else {
      alert("แชร์ตำแหน่ง: 13.7563° N, 100.5018° E");
    }
  };

  return (
    <>
      {/* SOS Menu Overlay */}
      {showSOSMenu && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowSOSMenu(false)}
        >
          {/* SOS Panel */}
          <div 
            className="absolute bottom-24 right-6 left-6 bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldAlert size={24} className="text-white" />
                <h3 className="text-white font-bold text-lg">SOS ฉุกเฉิน</h3>
              </div>
              <button 
                onClick={() => setShowSOSMenu(false)}
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Warning */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-red-800 font-semibold text-sm mb-1">
                      ฉุกเฉินเท่านั้น!
                    </p>
                    <p className="text-red-700 text-xs leading-relaxed">
                      ใช้เมื่อมีเหตุการณ์ฉุกเฉินเท่านั้น การใช้งานจะถูกบันทึก
                    </p>
                  </div>
                </div>
              </div>

              {/* Emergency Calls */}
              <div className="space-y-3 mb-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  โทรหาหน่วยงานฉุกเฉิน
                </p>
                {emergencyContacts.map((contact) => (
                  <button
                    key={contact.number}
                    onClick={() => handleCall(contact.number)}
                    className={`w-full bg-gradient-to-r ${contact.color} text-white p-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-between`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{contact.icon}</span>
                      <div className="text-left">
                        <p className="font-bold">{contact.name}</p>
                        <p className="text-sm opacity-90">{contact.number}</p>
                      </div>
                    </div>
                    <Phone size={24} />
                  </button>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  การดำเนินการด่วน
                </p>
                
                <button
                  onClick={() => navigate("/emergency-contacts")}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">👥</span>
                    <span>โทรหาคนรู้จัก</span>
                  </div>
                  <Phone size={24} />
                </button>

                <button
                  onClick={handleShareLocation}
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-3"
                >
                  <Share2 size={20} />
                  <span>แชร์ตำแหน่งปัจจุบัน</span>
                </button>

                <button
                  onClick={() => {
                    setShowSOSMenu(false);
                    navigate("/safety-center");
                  }}
                  className="w-full bg-gray-100 text-gray-700 p-4 rounded-xl font-semibold hover:bg-gray-200 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-3 border border-gray-200"
                >
                  <ShieldAlert size={20} />
                  <span>ไปยังศูนย์ความปลอดภัย</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating SOS Button */}
      <button
        onClick={() => setShowSOSMenu(true)}
        className="fixed bottom-24 left-6 w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full shadow-2xl flex items-center justify-center z-30 hover:shadow-red-500/50 transition-all transform hover:scale-110 active:scale-95 animate-pulse"
        aria-label="SOS Emergency"
      >
        <ShieldAlert size={32} className="text-white" />
      </button>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </>
  );
}