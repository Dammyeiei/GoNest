import { ArrowLeft, Car, Plus, Edit, Trash2, Check, X } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

interface CarData {
  id: string;
  brand: string;
  model: string;
  color: string;
  licensePlate: string;
  year: string;
  seats: number;
  isPrimary: boolean;
}

export function MyCars() {
  const navigate = useNavigate();
  const [showAddCar, setShowAddCar] = useState(false);
  const [cars, setCars] = useState<CarData[]>([
    {
      id: "1",
      brand: "Toyota",
      model: "Camry",
      color: "ดำ",
      licensePlate: "กก-1234",
      year: "2022",
      seats: 4,
      isPrimary: true,
    },
    {
      id: "2",
      brand: "Honda",
      model: "Civic",
      color: "ขาว",
      licensePlate: "ขข-5678",
      year: "2021",
      seats: 4,
      isPrimary: false,
    },
  ]);

  const [newCar, setNewCar] = useState<Partial<CarData>>({
    brand: "",
    model: "",
    color: "",
    licensePlate: "",
    year: "",
    seats: 4,
    isPrimary: false,
  });

  const handleAddCar = () => {
    if (newCar.brand && newCar.model && newCar.licensePlate) {
      const carToAdd: CarData = {
        id: Date.now().toString(),
        brand: newCar.brand,
        model: newCar.model,
        color: newCar.color || "",
        licensePlate: newCar.licensePlate,
        year: newCar.year || "",
        seats: newCar.seats || 4,
        isPrimary: cars.length === 0,
      };
      setCars([...cars, carToAdd]);
      setNewCar({
        brand: "",
        model: "",
        color: "",
        licensePlate: "",
        year: "",
        seats: 4,
        isPrimary: false,
      });
      setShowAddCar(false);
    }
  };

  const handleDeleteCar = (id: string) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  const handleSetPrimary = (id: string) => {
    setCars(
      cars.map((car) => ({
        ...car,
        isPrimary: car.id === id,
      }))
    );
  };

  const carColors = ["ดำ", "ขาว", "เงิน", "เทา", "แดง", "น้ำเงิน", "เขียว", "ทอง"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2F80ED] via-[#104AB7] to-[#0c1a3c] text-white px-6 pt-12 pb-24 relative overflow-hidden rounded-b-3xl">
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
              <Car size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">รถของฉัน</h1>
              <p className="text-white/80 text-sm">จัดการข้อมูลรถทั้งหมด</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cars List */}
      <div className="px-6 -mt-16 relative z-20 space-y-4 mb-24">
        {cars.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car size={40} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">ยังไม่มีรถ</h3>
            <p className="text-sm text-gray-600 mb-6">เพิ่มข้อมูลรถของคุณเพื่อเริ่มสร้างทริป</p>
          </div>
        ) : (
          cars.map((car) => (
            <div
              key={car.id}
              className={`bg-white rounded-3xl p-6 shadow-lg border-2 transition-all ${
                car.isPrimary ? "border-[#2F80ED]" : "border-gray-100"
              }`}
            >
              {car.isPrimary && (
                <div className="mb-3">
                  <span className="px-3 py-1 bg-gradient-to-r from-[#2F80ED] to-[#104AB7] text-white text-xs font-bold rounded-full">
                    รถหลัก
                  </span>
                </div>
              )}

              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFC700] to-[#FFD54F] rounded-2xl flex items-center justify-center shadow-lg">
                  <Car size={32} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {car.brand} {car.model}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {car.color} • {car.year} • {car.seats} ที่นั่ง
                  </p>
                  <p className="text-lg font-semibold text-[#2F80ED] mt-2">
                    {car.licensePlate}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                {!car.isPrimary && (
                  <button
                    onClick={() => handleSetPrimary(car.id)}
                    className="flex-1 py-2.5 bg-blue-50 text-[#2F80ED] rounded-xl font-medium text-sm border border-blue-200 hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <Check size={16} />
                    ตั้งเป็นรถหลัก
                  </button>
                )}
                <button
                  className={`${
                    car.isPrimary ? "flex-1" : "w-12"
                  } py-2.5 bg-gray-50 text-gray-700 rounded-xl font-medium text-sm border border-gray-200 hover:bg-gray-100 transition-colors flex items-center justify-center gap-2`}
                >
                  <Edit size={16} />
                  {car.isPrimary && <span>แก้ไข</span>}
                </button>
                {!car.isPrimary && (
                  <button
                    onClick={() => handleDeleteCar(car.id)}
                    className="w-12 py-2.5 bg-red-50 text-red-600 rounded-xl font-medium text-sm border border-red-200 hover:bg-red-100 transition-colors flex items-center justify-center"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Car Button - Fixed at bottom */}
      {!showAddCar && (
        <div className="fixed bottom-6 left-0 right-0 px-6 z-30">
          <button
            onClick={() => setShowAddCar(true)}
            className="w-full py-4 bg-gradient-to-r from-[#2F80ED] to-[#104AB7] text-white rounded-2xl font-bold shadow-2xl flex items-center justify-center gap-2 hover:shadow-xl transition-all transform hover:scale-[1.02]"
          >
            <Plus size={24} />
            เพิ่มรถใหม่
          </button>
        </div>
      )}

      {/* Add Car Form - Slide up panel */}
      {showAddCar && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">เพิ่มรถใหม่</h2>
              <button
                onClick={() => setShowAddCar(false)}
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              {/* Brand */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ยี่ห้อรถ *
                </label>
                <input
                  type="text"
                  value={newCar.brand}
                  onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                  placeholder="เช่น Toyota, Honda, Mazda"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2F80ED] focus:outline-none transition-colors"
                />
              </div>

              {/* Model */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  รุ่น *
                </label>
                <input
                  type="text"
                  value={newCar.model}
                  onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
                  placeholder="เช่น Camry, Civic, CX-5"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2F80ED] focus:outline-none transition-colors"
                />
              </div>

              {/* License Plate */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ทะเบียนรถ *
                </label>
                <input
                  type="text"
                  value={newCar.licensePlate}
                  onChange={(e) => setNewCar({ ...newCar, licensePlate: e.target.value })}
                  placeholder="เช่น กก-1234"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2F80ED] focus:outline-none transition-colors"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  สีรถ
                </label>
                <select
                  value={newCar.color}
                  onChange={(e) => setNewCar({ ...newCar, color: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2F80ED] focus:outline-none transition-colors bg-white"
                >
                  <option value="">เลือกสี</option>
                  {carColors.map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ปีที่ผลิต
                </label>
                <input
                  type="text"
                  value={newCar.year}
                  onChange={(e) => setNewCar({ ...newCar, year: e.target.value })}
                  placeholder="เช่น 2022"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2F80ED] focus:outline-none transition-colors"
                />
              </div>

              {/* Seats */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  จำนวนที่นั่ง
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[2, 3, 4, 5].map((seats) => (
                    <button
                      key={seats}
                      onClick={() => setNewCar({ ...newCar, seats })}
                      className={`py-3 rounded-xl font-semibold transition-all ${
                        newCar.seats === seats
                          ? "bg-gradient-to-r from-[#2F80ED] to-[#104AB7] text-white shadow-lg"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {seats}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowAddCar(false)}
                className="py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleAddCar}
                disabled={!newCar.brand || !newCar.model || !newCar.licensePlate}
                className="py-4 bg-gradient-to-r from-[#2F80ED] to-[#104AB7] text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                เพิ่มรถ
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
