import { useNavigate } from "react-router";
import { Car, Users, Shield, Sparkles, MapPin, DollarSign } from "lucide-react";
import { useState } from "react";
import logoImage from "../../../assets/e7c6ed347a7947014ab67be5184670eace5e56de.png";

export function Onboarding() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      icon: logoImage,
      title: "GoNest",
      subtitle: "แชร์ที่นั่ง หารค่าเดินทาง\nเดินทางไปด้วยกัน",
      description: "",
    },
    {
      icon: Car,
      iconBg: "#FFC700",
      title: "สำหรับคนขับ",
      description: "แชร์ที่ว่างในรถของคุณ และหารายได้ระหว่างทาง",
    },
    {
      icon: Users,
      iconBg: "#FFC700",
      title: "สำหรับผู้โดยสาร",
      description: "เดินทางสะดวก ประหยัด และปลอดภัย",
    },
  ];

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      navigate("/login");
    }
  };

  const handleSkip = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3B8FF0] via-[#2F80ED] to-[#3B8FF0] flex flex-col px-6 relative overflow-hidden">
      {/* Decorative circles - matching Home style */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/15 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/15 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute top-1/4 right-1/3 w-72 h-72 bg-white/5 rounded-full"></div>
      
      {/* Additional decorative elements with yellow accent */}
      <div className="absolute top-2/3 left-1/4 w-56 h-56 bg-[#FFC700]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#FFC700]/8 rounded-full blur-3xl"></div>
      
      {/* Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 py-12">
        <div className="text-center w-full max-w-md px-4">
          {/* Icon/Logo - Enlarged */}
          <div className="mb-2 flex items-center justify-center">
            {currentPage === 0 ? (
              <div className="relative">
                <div className="absolute inset-0 bg-white/25 rounded-full blur-3xl scale-125"></div>
                <img 
                  src={logoImage} 
                  alt="GoNest Logo" 
                  className="w-[280px] h-[280px] object-contain relative z-10 drop-shadow-2xl"
                />
              </div>
            ) : (
              <div className="relative">
                <div className="absolute inset-0 bg-[#FFC700]/25 rounded-full blur-xl scale-110"></div>
                <div
                  className="w-32 h-32 rounded-[2rem] flex items-center justify-center shadow-2xl relative z-10"
                  style={{ backgroundColor: pages[currentPage].iconBg }}
                >
                  {pages[currentPage].icon && typeof pages[currentPage].icon !== 'string' && (
                    <div className="text-[#2F80ED]">
                      {(() => {
                        const Icon = pages[currentPage].icon as any;
                        return <Icon size={60} strokeWidth={2.5} />;
                      })()}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Title - Hidden on first page */}
          {currentPage !== 0 && (
            null
          )}

          {/* Subtitle - More prominent */}
          <p className={`text-center text-white drop-shadow-lg font-medium leading-relaxed whitespace-pre-line ${currentPage === 0 ? 'text-xl mb-6 max-w-xs mx-auto' : 'text-base mb-5'}`}>
            {pages[currentPage].subtitle}
          </p>

          {/* Description */}
          {pages[currentPage].description && (
            <p className="text-center leading-relaxed px-2 text-white/80 max-w-xs mx-auto text-[20px]">
              {pages[currentPage].description}
            </p>
          )}
        </div>
      </div>

      {/* Fixed Bottom Section */}
      <div className="pb-12 w-full max-w-md mx-auto relative z-10 px-4">
        {/* Page Indicators - Refined */}
        <div className="flex gap-2.5 mb-12 justify-center">
          {pages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentPage
                  ? "w-12 bg-[#FFC700] shadow-lg shadow-[#FFC700]/40"
                  : "w-1.5 bg-white/35 hover:bg-white/55"
              }`}
            />
          ))}
        </div>

        {/* CTA Buttons - Modern Design */}
        <div className="space-y-4">
          <button
            onClick={handleNext}
            className="w-full bg-white/15 backdrop-blur-xl text-white py-4 rounded-2xl font-bold text-lg shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-[3px] border-white/70 hover:bg-white/25 hover:border-white hover:shadow-2xl"
          >
            {currentPage < pages.length - 1 ? "ถัดไป" : "เริ่มต้นใช้งาน"}
          </button>
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-gradient-to-r from-[#FFC700] to-[#FBBF24] py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-[#FFC700]/25 hover:shadow-[#FFC700]/40 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] hover:-translate-y-0.5 text-[#163967]"
          >
            เข้าสู่ระบบ
          </button>
        </div>
      </div>
    </div>
  );
}