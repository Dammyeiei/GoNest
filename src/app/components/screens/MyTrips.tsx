import { Plus, MapPin, Clock, Users, Edit, Check, X, AlertCircle, TrendingUp, Calendar, DollarSign } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { BottomNav } from "../shared/BottomNav";

export function MyTrips() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"upcoming" | "active" | "completed">("upcoming");

  const upcomingTrips = [
    {
      id: 1,
      from: "หอใน",
      fromDetail: "หอลำดวน",
      to: "ซอยคชพล",
      toDetail: "ร้านต้วน",
      date: "15 มี.ค. 2569",
      time: "08:00 น.",
      seatsAvailable: 2,
      totalSeats: 3,
      pendingRequests: 3,
      price: 30,
    },
    {
      id: 2,
      from: "สนามกีฬา",
      fromDetail: "สนามเทนนิส",
      to: "อาคารเรียน",
      toDetail: "C5",
      date: "17 มี.ค. 2569",
      time: "14:00 น.",
      seatsAvailable: 4,
      totalSeats: 4,
      pendingRequests: 0,
      price: 10,
    },
  ];

  const activeTrips = [
    {
      id: 3,
      from: "หอใน",
      fromDetail: "หอ F3",
      to: "เขื่อน",
      startTime: "09:00 น.",
      estimatedArrival: "09:05 น.",
      progress: 45,
      passengers: 2,
      totalSeats: 3,
    },
  ];

  const completedTrips = [
    {
      id: 4,
      from: "ซอยคชพล",
      to: "หอใน",
      date: "10 มี.ค. 2569",
      passengers: 3,
      totalSeats: 3,
      earnings: 750,
    },
    {
      id: 5,
      from: "หน้ามอ",
      to: "แม่สาย",
      date: "8 มี.ค. 2569",
      passengers: 2,
      totalSeats: 4,
      earnings: 50,
    },
  ];

  const [showRequests, setShowRequests] = useState<number | null>(null);

  const pendingPassengers = [
    { id: 1, name: "สมชาย ใจดี", rating: 4.8, seats: 1, avatar: "ส" },
    { id: 2, name: "นภา สุขใจ", rating: 4.9, seats: 2, avatar: "น" },
    { id: 3, name: "วิทย์ รักเรียน", rating: 4.7, seats: 1, avatar: "ว" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-24">
      {/* Header with Gradient Background */}
      <div className="bg-gradient-to-br from-[#2F80ED] via-[#1e5cb8] to-[#2F80ED] text-white px-6 pt-12 pb-24 relative overflow-hidden rounded-b-3xl">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">ทริปของฉัน</h1>
            <p className="text-white/80 text-sm">จัดการและติดตามทริปทั้งหมดของคุณ</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-6">
            
            
            
          </div>
        </div>
      </div>

      {/* Tabs - Overlapping header */}
      <div className="px-6 -mt-14 relative z-20 mb-6">
        <div className="bg-white rounded-2xl p-2 flex gap-2 shadow-xl border border-gray-100">
          <button
            onClick={() => setActiveTab("upcoming")}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all text-sm ${
              activeTab === "upcoming"
                ? "bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            จะมาถึง
          </button>
          <button
            onClick={() => setActiveTab("active")}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all text-sm ${
              activeTab === "active"
                ? "bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            กำลังใช้งาน
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all text-sm ${
              activeTab === "completed"
                ? "bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            เสร็จแล้ว
          </button>
        </div>
      </div>

      {/* Upcoming Trips */}
      {activeTab === "upcoming" && (
        <div className="px-6 space-y-4">
          {upcomingTrips.map((trip) => (
            <div key={trip.id} className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
              {/* Trip Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 text-xs font-bold rounded-full border border-blue-200">
                    ทริปที่จะมาถึง
                  </span>
                  {trip.pendingRequests > 0 && (
                    <button
                      onClick={() => setShowRequests(showRequests === trip.id ? null : trip.id)}
                      className="px-3 py-1.5 bg-gradient-to-r from-orange-50 to-orange-100 text-orange-700 text-xs font-bold rounded-full flex items-center gap-1.5 border border-orange-200 hover:shadow-md transition-all animate-pulse"
                    >
                      <AlertCircle size={12} />
                      {trip.pendingRequests} คำขอ
                    </button>
                  )}
                </div>
                <button
                  onClick={() => navigate(`/edit-trip/${trip.id}`)}
                  className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <Edit size={18} className="text-gray-600" />
                </button>
              </div>

              {/* Route */}
              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <div className="w-4 h-4 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full shadow-md"></div>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{trip.from}</p>
                    <p className="text-sm text-gray-500">หอ F1</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">{trip.time}</p>
                    <p className="text-xs text-gray-500">{trip.date}</p>
                  </div>
                </div>
                <div className="ml-2 border-l-2 border-dashed border-gray-300 h-8"></div>
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <div className="w-4 h-4 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-full shadow-md"></div>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">ซอยคชพล</p>
                    <p className="text-sm text-gray-500">ร้าน Wedrink</p>
                  </div>
                </div>
              </div>

              {/* Trip Info */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-xl">
                  <Users size={16} className="text-[#2F80ED]" />
                  <span className="font-medium">
                    เหลือ {trip.seatsAvailable}/{trip.totalSeats} ที่นั่ง
                  </span>
                </div>
                <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8]">฿20</div>
              </div>

              {/* Pending Requests */}
              {showRequests === trip.id && trip.pendingRequests > 0 && (
                <div className="pt-4 mt-4 border-t border-gray-200 space-y-3">
                  <h4 className="font-bold text-sm text-gray-800 mb-3 flex items-center gap-2">
                    <AlertCircle size={16} className="text-orange-600" />
                    คำขอรอการตอบรับ
                  </h4>
                  {pendingPassengers.map((passenger) => (
                    <div
                      key={passenger.id}
                      className="flex items-center gap-3 p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
                        {passenger.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-sm">{passenger.name}</p>
                        <p className="text-xs text-gray-600 flex items-center gap-1.5">
                          <span className="text-yellow-500">⭐</span>
                          <span className="font-medium">{passenger.rating}</span>
                          <span className="text-gray-400">•</span>
                          <span>{passenger.seats} ที่นั่ง</span>
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl flex items-center justify-center hover:shadow-lg transition-all transform hover:scale-105">
                          <Check size={18} />
                        </button>
                        <button className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl flex items-center justify-center hover:shadow-lg transition-all transform hover:scale-105">
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Active Trips */}
      {activeTab === "active" && (
        <div className="px-6 space-y-4">
          {activeTrips.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={40} className="text-gray-400" />
              </div>
              <p className="text-gray-800 font-bold text-lg mb-2">ไม่มีทริปที่กำลังใช้งาน</p>
              <p className="text-sm text-gray-500">ทริปที่กำลังเดินทางจะแสดงที่นี่</p>
            </div>
          ) : (
            activeTrips.map((trip) => (
              <div
                key={trip.id}
                onClick={() => navigate(`/active-trip/${trip.id}`)}
                className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-4 py-1.5 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold rounded-full shadow-md">
                    กำลังเดินทาง
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-bold text-gray-800">
                      {trip.progress}% สำเร็จ
                    </span>
                  </div>
                </div>

                {/* Route */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full shadow-md"></div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{trip.from}</p>
                      <p className="text-sm text-gray-500">{trip.fromDetail}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-lg">
                      <Clock size={12} />
                      {trip.startTime}
                    </div>
                  </div>
                  <div className="ml-2">
                    <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
                      <div
                        className="bg-gradient-to-r from-[#FFC107] to-[#FFD54F] h-3 rounded-full transition-all shadow-sm"
                        style={{ width: `${trip.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-full shadow-md"></div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{trip.to}</p>
                      <p className="text-sm text-gray-500">{trip.toDetail}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-lg">
                      <Clock size={12} />
                      ถึง {trip.estimatedArrival}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-xl">
                    <Users size={16} className="text-[#2F80ED]" />
                    <span className="font-medium">
                      {trip.passengers}/{trip.totalSeats} ผู้โดยสาร
                    </span>
                  </div>
                  <button className="text-sm text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] font-bold flex items-center gap-1">
                    ดูรายละเอียด
                    <span className="text-[#2F80ED]">→</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Completed Trips */}
      {activeTab === "completed" && (
        <div className="px-6 space-y-4">
          {completedTrips.map((trip) => (
            <div key={trip.id} className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-xs font-bold rounded-full border border-gray-300">
                  เสร็จสิ้นแล้ว
                </span>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                  <Calendar size={12} />
                  {trip.date}
                </div>
              </div>

              {/* Route */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-gray-400 rounded-full shadow-sm"></div>
                  <span className="text-gray-900 font-semibold">{trip.from}</span>
                </div>
                <div className="ml-1.5 border-l-2 border-dashed border-gray-300 h-6"></div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-gray-400 rounded-full shadow-sm"></div>
                  <span className="text-gray-900 font-semibold">{trip.to}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-xl">
                  <Users size={16} className="text-gray-500" />
                  <span className="font-medium">
                    {trip.passengers}/{trip.totalSeats} ผู้โดยสาร
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign size={16} className="text-green-600" />
                  <span className="text-lg font-bold text-green-600">฿30</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}