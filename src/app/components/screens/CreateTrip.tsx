import { ArrowLeft, MapPin, Calendar, Clock, Users, Settings, Plus, X, Map, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";

export function CreateTrip() {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("oneway");
  const [stops, setStops] = useState<string[]>([]);
  const [selectedSeats, setSelectedSeats] = useState(3);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  // Check if driver setup is complete
  useEffect(() => {
    const isSetupComplete = localStorage.getItem("driverSetupComplete");
    if (!isSetupComplete) {
      navigate("/driver-setup");
    }
  }, [navigate]);

  const locationSuggestions = [
    "หอใน (สยาม)",
    "หอใน (อโศก)",
    "หอใน (สุขุมวิท)",
    "ซอยคชพล (หาดจอมเทียน)",
    "ซอยคชพล (เซ็นทรัลพัทยา)",
    "ชลบุรี (ศรีราชา)",
    "ระยอง (เมืองระยอง)",
  ];

  const addStop = () => {
    setStops([...stops, ""]);
  };

  const removeStop = (index: number) => {
    setStops(stops.filter((_, i) => i !== index));
  };

  const handlePublishTrip = () => {
    setShowConfirmDialog(true);
  };

  const confirmPublish = () => {
    setShowConfirmDialog(false);
    // Navigate to my trips after publishing
    navigate("/my-trips");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#0c1a3c] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">สร้างทริป</h1>
        </div>
        <p className="text-gray-300">โพสต์ทริปและหาผู้โดยสาร</p>
      </div>

      {/* Form */}
      <div className="px-6 py-6 space-y-4">
        {/* Map Preview */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <Map size={20} className="text-[#FFC700]" />
            <h3 className="font-semibold text-gray-800">ตัวอย่างเส้นทาง</h3>
          </div>
          <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-[#0c1a3c] mx-auto mb-2" />
                <p className="text-sm text-gray-600">แผนที่จะแสดงเมื่อเลือกเส้นทาง</p>
                <p className="text-xs text-gray-500 mt-1">ระยะทาง ~150 กม.</p>
              </div>
            </div>
            {/* Mock route line */}
            <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#FFC700] rounded-full shadow-lg"></div>
            <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-[#0c1a3c] rounded-full shadow-lg"></div>
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path
                d="M 60 60 Q 120 80 180 120"
                stroke="#0c1a3c"
                strokeWidth="3"
                fill="none"
                strokeDasharray="5,5"
                opacity="0.5"
              />
            </svg>
          </div>
        </div>

        {/* Route */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin size={20} className="text-[#FFC700]" />
            เส้นทาง
          </h3>
          <div className="space-y-3">
            <div className="relative">
              <label className="text-sm text-gray-600 mb-1 block">จุดเริ่มต้น</label>
              <input
                type="text"
                placeholder="ค้นหาสถานที่..."
                onFocus={() => setShowFromSuggestions(true)}
                onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors"
              />
              {showFromSuggestions && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                  {locationSuggestions.map((location, idx) => (
                    <button
                      key={idx}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100 last:border-0"
                      onClick={() => setShowFromSuggestions(false)}
                    >
                      <MapPin size={16} className="text-gray-400" />
                      <span className="text-gray-800">{location}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Intermediate Stops */}
            {stops.map((stop, index) => (
              <div key={index} className="relative">
                <label className="text-sm text-gray-600 mb-1 block">จุดแวะที่ {index + 1}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="ระบุจุดแวะพัก"
                    value={stop}
                    onChange={(e) => {
                      const newStops = [...stops];
                      newStops[index] = e.target.value;
                      setStops(newStops);
                    }}
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors"
                  />
                  <button
                    onClick={() => removeStop(index)}
                    className="w-12 h-12 flex items-center justify-center bg-red-50 text-red-600 rounded-xl border border-red-200 hover:bg-red-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            ))}

            <div className="relative">
              <label className="text-sm text-gray-600 mb-1 block">จุดหมายปลายทาง</label>
              <input
                type="text"
                placeholder="ค้นหาสถานที่..."
                onFocus={() => setShowToSuggestions(true)}
                onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors"
              />
              {showToSuggestions && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                  {locationSuggestions.map((location, idx) => (
                    <button
                      key={idx}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100 last:border-0"
                      onClick={() => setShowToSuggestions(false)}
                    >
                      <MapPin size={16} className="text-gray-400" />
                      <span className="text-gray-800">{location}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={addStop}
              className="text-sm text-[#0c1a3c] font-medium flex items-center gap-2 hover:text-[#FFC700] transition-colors"
            >
              <Plus size={16} />
              เพิ่มจุดแวะระหว่างทาง
            </button>
          </div>
        </div>

        {/* Trip Type */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4">ประเภทการเดินทาง</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setTripType("oneway")}
              className={`py-3 px-4 rounded-xl font-medium border-2 transition-all ${
                tripType === "oneway"
                  ? "bg-[#FFC700] border-[#FFC700] text-[#0c1a3c]"
                  : "bg-white border-gray-200 text-gray-700 hover:border-[#FFC700]"
              }`}
            >
              เที่ยวเดียว
            </button>
            <button
              onClick={() => setTripType("roundtrip")}
              className={`py-3 px-4 rounded-xl font-medium border-2 transition-all ${
                tripType === "roundtrip"
                  ? "bg-[#FFC700] border-[#FFC700] text-[#0c1a3c]"
                  : "bg-white border-gray-200 text-gray-700 hover:border-[#FFC700]"
              }`}
            >
              ไป-กลับ
            </button>
          </div>
        </div>

        {/* Date & Time */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar size={20} className="text-[#FFC700]" />
            วันและเวลา
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">วันที่ออกเดินทาง</label>
                <input
                  type="date"
                  defaultValue="2026-03-15"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">เวลา</label>
                <input
                  type="time"
                  defaultValue="08:00"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors"
                />
              </div>
            </div>

            {tripType === "roundtrip" && (
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">วันที่กลับ</label>
                  <input
                    type="date"
                    defaultValue="2026-03-16"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">เวลา</label>
                  <input
                    type="time"
                    defaultValue="18:00"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Passengers & Price */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Users size={20} className="text-[#FFC700]" />
            ผู้โดยสารและราคา
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">จำนวนที่นั่งว่าง</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => setSelectedSeats(num)}
                    className={`flex-1 py-3 rounded-xl font-semibold border-2 transition-all ${
                      selectedSeats === num
                        ? "bg-[#FFC700] border-[#FFC700] text-[#0c1a3c]"
                        : "bg-gray-50 border-gray-200 text-gray-700 hover:border-[#FFC700]"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">ราคาต่อที่นั่ง</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl font-semibold">฿</span>
                <input
                  type="number"
                  placeholder="0"
                  defaultValue="250"
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors text-xl font-semibold"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">แนะนำ: ฿200-300 ตามระยะทาง</p>
            </div>
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Settings size={20} className="text-[#FFC700]" />
            ข้อมูลรถ
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">เลือกรถยนต์</label>
              <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors">
                <option>Tesla Model 3 - ขาว</option>
                <option>Honda Accord - ดำ</option>
                <option>Toyota Camry - เงิน</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-2 block">ข้อกำหนดการเดินทาง</label>
              <div className="flex flex-wrap gap-2">
                {["ห้ามสูบบุหรี่", "เปิดเพลงได้", "พาสัตว์เลี้ยงได้", "พกกระเป๋าได้", "มีแอร์"].map((pref) => (
                  <label
                    key={pref}
                    className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm cursor-pointer hover:border-[#FFC700] hover:bg-[#FFC700]/10 transition-colors"
                  >
                    <input type="checkbox" className="mr-2" defaultChecked={pref === "ห้ามสูบบุหรี่" || pref === "เปิดเพลงได้"} />
                    {pref}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <label className="text-sm text-gray-600 mb-2 block">หมายเหตุเพิ่มเติม (ไม่จำเป็น)</label>
          <textarea
            placeholder="ข้อมูลเพิ่มเติมหรือจุดนัดพบ..."
            rows={3}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#FFC700] transition-colors resize-none"
          />
        </div>

        {/* Submit Button */}
        <button 
          onClick={handlePublishTrip}
          className="w-full bg-[#FFC700] text-[#0c1a3c] py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
        >
          เผยแพร่ทริป
        </button>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFC700] to-[#FFD54F] rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles size={32} className="text-[#0c1a3c]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">ยืนยันการเผยแพร่ทริป?</h3>
              <p className="text-sm text-gray-600">
                ทริปของคุณจะถูกเผยแพร่ให้ผู้โดยสารเห็น และเราจะแนะนำผู้โดยสารที่เหมาะสมให้คุณ
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowConfirmDialog(false)}
                className="py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                onClick={confirmPublish}
                className="py-3 bg-gradient-to-r from-[#FFC700] to-[#FFD54F] text-[#0c1a3c] rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                ยืนยัน
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}