import {
  ArrowLeft,
  Navigation,
  Phone,
  MessageCircle,
  MapPin,
  Users,
  Clock,
  Car,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import mapImage from "../../../assets/60f654f8d48b957c3e349a51cb623ef7be43df61.png";

export function ActiveTrip() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Map Area */}
      <div className="flex-1 bg-gradient-to-br from-blue-100 to-blue-200 relative">
        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 px-6 pt-12 pb-4 bg-gradient-to-b from-black/50 to-transparent">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/my-trips")}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-xl transition-shadow border-2 border-gray-100"
            >
              <ArrowLeft size={24} className="text-gray-800" />
            </button>
            <div className="bg-green-500 px-4 py-2 rounded-full shadow-lg">
              <span className="text-white font-semibold text-sm">
                กำลังเดินทาง
              </span>
            </div>
          </div>
        </div>

        {/* Map Mockup */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={mapImage}
            alt="Map"
            className="w-full h-full object-cover"
          />
          {/* Route Line Overlay */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FFC107', stopOpacity: 0.9 }} />
                <stop offset="100%" style={{ stopColor: '#2F80ED', stopOpacity: 0.9 }} />
              </linearGradient>
            </defs>
            <path
              d="M 25 35 Q 45 40, 60 55 T 80 75"
              stroke="url(#routeGradient)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="3,2"
            />
          </svg>

          {/* Start Marker - Bangkok */}
          <div className="absolute top-[35%] left-[25%] transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-[#FFC107] rounded-full border-4 border-white shadow-lg flex items-center justify-center">
              <MapPin size={16} className="text-white" fill="white" />
            </div>
            <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
              <span className="text-xs font-bold text-gray-800">กรุงเทพฯ</span>
            </div>
          </div>

          {/* Car Marker (Current Position) */}
          <div className="absolute top-[55%] left-[60%] transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-full border-4 border-white shadow-2xl flex items-center justify-center animate-pulse">
                <Car size={24} className="text-white" />
              </div>
              {/* Pulse Effect */}
              <div className="absolute inset-0 w-12 h-12 bg-[#2F80ED] rounded-full animate-ping opacity-20"></div>
            </div>
          </div>

          {/* End Marker - Pattaya */}
          <div className="absolute top-[75%] left-[80%] transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-[#2F80ED] rounded-full border-4 border-white shadow-lg flex items-center justify-center">
              <MapPin size={16} className="text-white" fill="white" />
            </div>
            <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
              <span className="text-xs font-bold text-gray-800">พัทยา</span>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        
      </div>

      {/* Trip Info Panel */}
      <div className="bg-white rounded-t-3xl px-6 py-6 shadow-2xl">
        {/* Route */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 bg-[#FFC107] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">ออกจาก</p>
              <p className="font-semibold text-gray-800">
                กรุงเทพฯ
              </p>
            </div>
            <Clock size={16} className="text-gray-400" />
            <span className="text-sm text-gray-600">
              08:00 น.
            </span>
          </div>
          <div className="ml-1.5 border-l-2 border-dashed border-gray-300 h-6"></div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#0c1a3c] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">ไปถึง</p>
              <p className="font-semibold text-gray-800">
                พัทยา
              </p>
            </div>
            <Clock size={16} className="text-gray-400" />
            <span className="text-sm text-gray-600">
              10:30 น.
            </span>
          </div>
        </div>

        {/* Passengers */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Users size={18} />
            ผู้โดยสาร (2)
          </h3>
          <div className="space-y-2">
            {[
              {
                name: "เอ็มม่า วิลสัน",
                pickup: "สยาม",
                phone: true,
              },
              {
                name: "เจมส์ บราวน์",
                pickup: "อโศก",
                phone: true,
              },
            ].map((passenger, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full flex items-center justify-center text-white font-bold">
                    {passenger.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {passenger.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {passenger.pickup}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <MessageCircle
                      size={18}
                      className="text-gray-600"
                    />
                  </button>
                  <button className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <Phone
                      size={18}
                      className="text-gray-600"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button className="py-3 bg-gray-100 text-gray-800 rounded-xl font-medium flex items-center justify-center gap-2">
            <MapPin size={18} />
            นำทาง
          </button>
          <button 
            onClick={() => navigate("/home")}
            className="py-3 bg-red-50 text-red-600 rounded-xl font-medium border border-red-200"
          >
            จบทริป
          </button>
        </div>
      </div>
    </div>
  );
}