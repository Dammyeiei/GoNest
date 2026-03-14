import { ArrowLeft, Star, MapPin, Clock, Users, Shield, MessageCircle, Calendar } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { RouteMatchBadge } from "../shared/RouteMatchBadge";
import mapImage from "../../../assets/98c9d2fb2b7e4a52461e9edbb7223e08067b9449.png";

export function TripDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Route match percentage based on user's search/preferences
  const routeMatchPercentage = 95;

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 sticky top-0 z-10 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} className="text-gray-800" />
          </button>
          <h1 className="text-xl font-semibold text-gray-800">รายละเอียดทริป</h1>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
        <img
          src={mapImage}
          alt="Map"
          className="w-full h-full object-cover"
        />
        {/* Route Match Badge */}
        <div className="absolute top-4 right-4">
          <RouteMatchBadge percentage={routeMatchPercentage} size="medium" />
        </div>
      </div>

      {/* Driver Info */}
      <div className="px-6 py-6 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full flex items-center justify-center text-white font-bold text-2xl">
              ส
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">สารา จอห์นสัน</h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-[#FFC107] fill-[#FFC107]" />
                  <span className="font-semibold text-gray-800">4.9</span>
                  <span className="text-sm text-gray-500">(127 ทริป)</span>
                </div>
              </div>
              <div className="mt-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  👩 หญิง
                </span>
              </div>
            </div>
          </div>
          <button className="p-3 bg-gray-100 rounded-full">
            <MessageCircle size={20} className="text-[#104AB7]" />
          </button>
        </div>

        <div className="flex gap-2">
          <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-200">
            <Shield size={12} className="inline mr-1" />
            ยืนยันตัวตนแล้ว
          </span>
          <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-200">
            Tesla Model 3 • ขาว
          </span>
        </div>
      </div>

      {/* Trip Info */}
      <div className="px-6 py-6 space-y-6">
        {/* Route */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4">เส้นทาง</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <div className="w-3 h-3 bg-[#FFC107] rounded-full"></div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">หอใน</p>
                <p className="text-sm text-gray-500">แถว D1</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">08:00 น.</p>
              </div>
            </div>
            <div className="ml-1.5 border-l-2 border-dashed border-gray-300 h-8"></div>
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <div className="w-3 h-3 bg-[#104AB7] rounded-full"></div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">ซอยคชพล</p>
                <p className="text-sm text-gray-500">คาเฟ่</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">08:10 น.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trip Details */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4">ข้อมูลการเดินทาง</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={18} />
                <span>วันที่</span>
              </div>
              <span className="font-medium text-gray-800">15 มีนาคม 2569</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={18} />
                <span>ระยะเวลา</span>
              </div>
              <span className="font-medium text-gray-800">~10 นาที</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-600">
                <Users size={18} />
                <span>ที่นั่งว่าง</span>
              </div>
              <span className="font-medium text-gray-800">3 ที่นั่ง</span>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3">ข้อกำหนด</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full">ห้ามสูบบุหรี่</span>
            <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full">เปิดเพลงได้</span>
            <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full">พาสัตว์เลี้ยงได้</span>
            <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full">กระเป๋าได้ 2 ใบ</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 safe-area-bottom">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-600">ราคาต่อที่นั่ง</p>
            <p className="text-3xl font-bold text-[#104AB7]">฿20</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">เลือกที่นั่ง</p>
            <select className="text-lg font-semibold text-gray-800 bg-gray-100 px-3 py-1 rounded-lg outline-none">
              <option>1</option>
              <option>2</option>
              <option>3</option>
            </select>
          </div>
        </div>
        <button 
          onClick={() => navigate(`/book/${id}`)}
          className="w-full bg-[#FFC107] text-[#104AB7] py-4 rounded-2xl font-semibold text-lg shadow-lg"
        >
          ขอจองที่นั่ง
        </button>
      </div>
    </div>
  );
}