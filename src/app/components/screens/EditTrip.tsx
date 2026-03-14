import { ArrowLeft, MapPin, Calendar, Clock, Users, DollarSign, Car, Plus, X, AlertCircle, Shield } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useState } from "react";

type EditMode = "full" | "locked";

export function EditTrip() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // ข้อมูลทริปจากฐานข้อมูล (ตัวอย่าง)
  const tripData = {
    totalSeats: 3,
    seatsAvailable: 2, // เหลือ 2 ที่นั่ง = มีคนจอง 1 คนแล้ว
  };
  
  // คำนวณจำนวนผู้โดยสารที่จองแล้ว
  const bookedPassengers = tripData.totalSeats - tripData.seatsAvailable;
  
  // ตรวจสอบว่ามีผู้โดยสารจองหรือไม่
  const editMode: EditMode = bookedPassengers > 0 ? "locked" : "full";
  
  // ข้อมูลทริปเดิม
  const [formData, setFormData] = useState({
    from: "หอใน",
    fromDetail: "สยาม",
    to: "ซอยคชพล",
    toDetail: "หาดจอมเทียน",
    date: "2569-03-15",
    time: "08:00",
    seats: tripData.seatsAvailable,
    price: 20,
    carModel: "Honda City",
    carColor: "ขาว",
    carPlate: "กข-1234 กรุงเทพมหานคร",
  });
  
  const [stops, setStops] = useState<string[]>([]);
  const [newStop, setNewStop] = useState("");
  
  const handleAddStop = () => {
    if (newStop.trim()) {
      setStops([...stops, newStop.trim()]);
      setNewStop("");
    }
  };
  
  const handleRemoveStop = (index: number) => {
    setStops(stops.filter((_, i) => i !== index));
  };
  
  const handleSave = () => {
    // บันทึกข้อมูล
    console.log("Saving trip data:", formData);
    navigate("/my-trips");
  };
  
  const handleCancel = () => {
    navigate("/my-trips");
  };
  
  const handleCancelTrip = () => {
    if (confirm("คุณแน่ใจหรือไม่ว่าต้องการยกเลิกทริปนี้?")) {
      navigate("/my-trips");
    }
  };
  
  const isFieldDisabled = (field: "route" | "time" | "seats" | "price") => {
    if (editMode === "locked") return true;
    return false;
  };
  
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#104AB7] text-white px-6 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={handleCancel} className="p-2 hover:bg-white/10 rounded-full">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">แก้ไขทริป</h1>
        </div>
        
        {/* Status Messages */}
        {editMode === "full" && (
          <div className="mt-4 bg-green-500/20 border border-green-400/30 rounded-xl p-3 flex items-start gap-2">
            <Shield size={18} className="text-green-300 mt-0.5" />
            <p className="text-sm text-green-100">คุณสามารถแก้ไขข้อมูลทริปทั้งหมดได้</p>
          </div>
        )}
        
        {editMode === "locked" && (
          <div className="mt-4 bg-red-500/20 border border-red-400/30 rounded-xl p-3 flex items-start gap-2">
            <AlertCircle size={18} className="text-red-300 mt-0.5" />
            <p className="text-sm text-red-100">ไม่สามารถแก้ไขทริปได้ เนื่องจากมีผู้โดยสารจองแล้ว</p>
          </div>
        )}
      </div>
      
      {editMode === "locked" ? (
        // กรณีล็อกการแก้ไข - แสดงเฉพาะปุ่มยกเลิกทริป
        <div className="px-6 py-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} className="text-gray-400" />
              </div>
              <p className="text-gray-800 font-medium mb-2">ไม่สามารถแก้ไขทริปได้</p>
              <p className="text-sm text-gray-500">ทริปนี้มีผู้โดยสารจองแล้ว</p>
            </div>
            
            <button
              onClick={handleCancelTrip}
              className="w-full py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors"
            >
              ยกเลิกทริป
            </button>
          </div>
        </div>
      ) : (
        // ฟอร์มแก้ไขทริป
        <div className="px-6 py-6 space-y-4">
          {/* จุดเริ่มต้น */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin size={16} className="inline mr-1" />
              จุดเริ่มต้น
            </label>
            <input
              type="text"
              value={formData.from}
              onChange={(e) => setFormData({ ...formData, from: e.target.value })}
              disabled={isFieldDisabled("route")}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
              placeholder="ระบุสถานที่เริ่มต้น"
            />
            <input
              type="text"
              value={formData.fromDetail}
              onChange={(e) => setFormData({ ...formData, fromDetail: e.target.value })}
              disabled={isFieldDisabled("route")}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl mt-2 focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
              placeholder="รายละเอียดเพิ่มเติม"
            />
          </div>
          
          {/* จุดหมายปลายทาง */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin size={16} className="inline mr-1" />
              จุดหมายปลายทาง
            </label>
            <input
              type="text"
              value={formData.to}
              onChange={(e) => setFormData({ ...formData, to: e.target.value })}
              disabled={isFieldDisabled("route")}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
              placeholder="ระบุจุดหมายปลายทาง"
            />
            <input
              type="text"
              value={formData.toDetail}
              onChange={(e) => setFormData({ ...formData, toDetail: e.target.value })}
              disabled={isFieldDisabled("route")}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl mt-2 focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
              placeholder="รายละเอียดเพิ่มเติม"
            />
          </div>
          
          {/* จุดแวะ */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin size={16} className="inline mr-1" />
              จุดแวะระหว่างทาง
            </label>
            
            {stops.map((stop, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={stop}
                  disabled={isFieldDisabled("route")}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-700"
                  readOnly
                />
                {!isFieldDisabled("route") && (
                  <button
                    onClick={() => handleRemoveStop(index)}
                    className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
            
            {!isFieldDisabled("route") && (
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="text"
                  value={newStop}
                  onChange={(e) => setNewStop(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7]"
                  placeholder="เพิ่มจุดแวะ"
                  onKeyPress={(e) => e.key === "Enter" && handleAddStop()}
                />
                <button
                  onClick={handleAddStop}
                  className="p-3 bg-[#104AB7] text-white rounded-xl hover:bg-[#0d3d95]"
                >
                  <Plus size={18} />
                </button>
              </div>
            )}
          </div>
          
          {/* วันที่และเวลา */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar size={16} className="inline mr-1" />
                วันที่เดินทาง
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                disabled={isFieldDisabled("time")}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
              />
            </div>
            
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock size={16} className="inline mr-1" />
                เวลาออกเดินทาง
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                disabled={isFieldDisabled("time")}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
              />
            </div>
          </div>
          
          {/* จำนวนที่นั่งและราคา */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users size={16} className="inline mr-1" />
                จำนวนที่นั่งว่าง
              </label>
              <select
                value={formData.seats}
                onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                disabled={isFieldDisabled("seats")}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} ที่นั่ง
                  </option>
                ))}
              </select>
            </div>
            
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign size={16} className="inline mr-1" />
                ราคา
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">฿</span>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                  disabled={isFieldDisabled("price")}
                  className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7] disabled:bg-gray-100 disabled:text-gray-500"
                  placeholder="20"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">ตัวอย่าง: 20 บาท</p>
            </div>
          </div>
          
          {/* ข้อมูลรถ */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Car size={16} className="inline mr-1" />
              ข้อมูลรถ
            </label>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-600 mb-1 block">รุ่นรถ</label>
                <input
                  type="text"
                  value={formData.carModel}
                  onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7]"
                  placeholder="เช่น Honda City"
                />
              </div>
              
              <div>
                <label className="text-xs text-gray-600 mb-1 block">สีรถ</label>
                <input
                  type="text"
                  value={formData.carColor}
                  onChange={(e) => setFormData({ ...formData, carColor: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7]"
                  placeholder="เช่น ขาว"
                />
              </div>
              
              <div>
                <label className="text-xs text-gray-600 mb-1 block">ป้ายทะเบียน</label>
                <input
                  type="text"
                  value={formData.carPlate}
                  onChange={(e) => setFormData({ ...formData, carPlate: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#104AB7]"
                  placeholder="เช่น กข-1234 กรุงเทพมหานคร"
                />
              </div>
            </div>
          </div>
          
          {/* ปุ่มบันทึกและยกเลิก */}
          <div className="space-y-3 pt-4">
            <button
              onClick={handleSave}
              className="w-full py-4 bg-[#104AB7] text-white rounded-xl font-semibold hover:bg-[#0d3d95] transition-colors"
            >
              บันทึกการเปลี่ยนแปลง
            </button>
            
            <button
              onClick={handleCancel}
              className="w-full py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              ยกเลิก
            </button>
          </div>
        </div>
      )}
    </div>
  );
}