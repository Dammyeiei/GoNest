import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Phone,
  MapPin,
  Car,
  Hash,
  CreditCard,
  Building,
  CheckCircle2,
  Upload,
  Camera,
} from "lucide-react";

export function DriverSetup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  // Step 1: Personal Details
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
    lastName: "",
    idCard: "",
    address: "",
    emergencyContact: "",
    emergencyPhone: "",
  });

  // Step 2: Vehicle Info
  const [vehicleInfo, setVehicleInfo] = useState({
    licensePlate: "",
    brand: "",
    model: "",
    year: "",
    color: "",
    seats: "",
  });

  // Step 3: Bank Account
  const [bankInfo, setBankInfo] = useState({
    bankName: "",
    accountNumber: "",
    accountName: "",
  });

  const handlePersonalChange = (field: string, value: string) => {
    setPersonalInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleVehicleChange = (field: string, value: string) => {
    setVehicleInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleBankChange = (field: string, value: string) => {
    setBankInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Save data and navigate to create trip
      localStorage.setItem("driverSetupComplete", "true");
      localStorage.setItem("personalInfo", JSON.stringify(personalInfo));
      localStorage.setItem("vehicleInfo", JSON.stringify(vehicleInfo));
      localStorage.setItem("bankInfo", JSON.stringify(bankInfo));
      navigate("/create-trip");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate("/home");
    }
  };

  const isStepValid = () => {
    if (currentStep === 1) {
      return (
        personalInfo.firstName &&
        personalInfo.lastName &&
        personalInfo.idCard &&
        personalInfo.address &&
        personalInfo.emergencyContact &&
        personalInfo.emergencyPhone
      );
    }
    if (currentStep === 2) {
      return (
        vehicleInfo.licensePlate &&
        vehicleInfo.brand &&
        vehicleInfo.model &&
        vehicleInfo.year &&
        vehicleInfo.color &&
        vehicleInfo.seats
      );
    }
    if (currentStep === 3) {
      return (
        bankInfo.bankName && bankInfo.accountNumber && bankInfo.accountName
      );
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="text-white px-6 pt-12 pb-6 bg-[#104ab7]">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={handleBack}
            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold">ตั้งค่าข้อมูลคนขับ</h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                  step === currentStep
                    ? "bg-[#FFC107] text-[#0c1a3c]"
                    : step < currentStep
                    ? "bg-green-500 text-white"
                    : "bg-white/20 text-white"
                }`}
              >
                {step < currentStep ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <span>{step}</span>
                )}
              </div>
              {step < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded-full transition-colors ${
                    step < currentStep ? "bg-green-500" : "bg-white/20"
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>

        {/* Step Labels */}
        <div className="flex justify-between text-xs mt-2">
          <span
            className={currentStep === 1 ? "text-[#FFC107]" : "text-gray-300"}
          >
            ข้อมูลส่วนตัว
          </span>
          <span
            className={currentStep === 2 ? "text-[#FFC107]" : "text-gray-300"}
          >
            ข้อมูลรถ
          </span>
          <span
            className={currentStep === 3 ? "text-[#FFC107]" : "text-gray-300"}
          >
            บัญชีธนาคาร
          </span>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 py-6">
        {/* Step 1: Personal Details */}
        {currentStep === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#0c1a3c] mb-2">
                รายละเอียดส่วนตัวที่จำเป็น
              </h2>
              <p className="text-sm text-gray-600">
                ข้อมูลเหล่านี้จำเป็นสำหรับการยืนยันตัวตนและความปลอดภัย
              </p>
            </div>

            {/* First Name */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                ชื่อ
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={personalInfo.firstName}
                  onChange={(e) => handlePersonalChange("firstName", e.target.value)}
                  placeholder="ชื่อ"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                นามสกุล
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={personalInfo.lastName}
                  onChange={(e) => handlePersonalChange("lastName", e.target.value)}
                  placeholder="นามสกุล"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* ID Card */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                เลขบัตรประชาชน
              </label>
              <div className="relative">
                <Hash
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={personalInfo.idCard}
                  onChange={(e) => handlePersonalChange("idCard", e.target.value)}
                  placeholder="X-XXXX-XXXXX-XX-X"
                  maxLength={13}
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                ที่อยู่ปัจจุบัน
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-4 text-gray-400"
                  size={20}
                />
                <textarea
                  value={personalInfo.address}
                  onChange={(e) => handlePersonalChange("address", e.target.value)}
                  placeholder="กรอกที่อยู่ของคุณ"
                  rows={3}
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent resize-none"
                />
              </div>
            </div>

            {/* Emergency Contact */}
            <div>
              
              <div className="relative">
                
                
              </div>
            </div>

            {/* Emergency Phone */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                เบอร์โทรฉุกเฉิน
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="tel"
                  value={personalInfo.emergencyPhone}
                  onChange={(e) =>
                    handlePersonalChange("emergencyPhone", e.target.value)
                  }
                  placeholder="0XX-XXX-XXXX"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Upload ID Card */}
            <div className="mt-6">
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                อัพโหลดรูปบัตรประชาชน
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#104AB7] transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">
                  คลิกเพื่ออัพโหลดหรือลากไฟล์มาวาง
                </p>
                <p className="text-xs text-gray-400">PNG, JPG (สูงสุด 5MB)</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Vehicle Info */}
        {currentStep === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#0c1a3c] mb-2">
                ข้อมูลรถยนต์
              </h2>
              <p className="text-sm text-gray-600">
                กรอกข้อมูลรถที่คุณจะใช้ให้บริการแชร์ที่นั่ง
              </p>
            </div>

            {/* License Plate */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                ทะเบียนรถ
              </label>
              <div className="relative">
                <Hash
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={vehicleInfo.licensePlate}
                  onChange={(e) =>
                    handleVehicleChange("licensePlate", e.target.value)
                  }
                  placeholder="กท-1234"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Brand & Model */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                  ยี่ห้อ
                </label>
                <div className="relative">
                  <Car
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    value={vehicleInfo.brand}
                    onChange={(e) =>
                      handleVehicleChange("brand", e.target.value)
                    }
                    placeholder="Honda"
                    className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                  รุ่น
                </label>
                <input
                  type="text"
                  value={vehicleInfo.model}
                  onChange={(e) => handleVehicleChange("model", e.target.value)}
                  placeholder="Civic"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 px-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Year & Color */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                  ปี
                </label>
                <input
                  type="text"
                  value={vehicleInfo.year}
                  onChange={(e) => handleVehicleChange("year", e.target.value)}
                  placeholder="2023"
                  maxLength={4}
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 px-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                  สี
                </label>
                <input
                  type="text"
                  value={vehicleInfo.color}
                  onChange={(e) => handleVehicleChange("color", e.target.value)}
                  placeholder="ขาว"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 px-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Seats */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                จำนวนที่นั่งที่สามารถให้บริการได้
              </label>
              <select
                value={vehicleInfo.seats}
                onChange={(e) => handleVehicleChange("seats", e.target.value)}
                className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
              >
                <option value="">เลือกจำนวนที่นั่ง</option>
                <option value="1">1 ที่นั่ง</option>
                <option value="2">2 ที่นั่ง</option>
                <option value="3">3 ที่นั่ง</option>
                <option value="4">4 ที่นั่ง</option>
                <option value="5">5 ที่นั่ง</option>
                <option value="6">6 ที่นั่ง</option>
                <option value="7">7 ที่นั่ง</option>
              </select>
            </div>

            {/* Upload Vehicle Photos */}
            <div className="mt-6">
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                รูปถ่ายรถยนต์
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#104AB7] transition-colors cursor-pointer">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">
                  อัพโหลดรูปรถของคุณ
                </p>
                <p className="text-xs text-gray-400">
                  ถ่ายจากหลายมุมเพื่อให้ผู้โดยสารมั่นใจ
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Bank Account */}
        {currentStep === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#0c1a3c] mb-2">
                บัญชีธนาคาร
              </h2>
              <p className="text-sm text-gray-600">
                ข้อมูลสำหรับรับเงินค่าโดยสาร
              </p>
            </div>

            {/* Bank Name */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                ธนาคาร
              </label>
              <div className="relative">
                <Building
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <select
                  value={bankInfo.bankName}
                  onChange={(e) => handleBankChange("bankName", e.target.value)}
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent appearance-none"
                >
                  <option value="">เลือกธนาคาร</option>
                  <option value="ธนาคารกรุงเทพ">ธนาคารกรุงเทพ</option>
                  <option value="ธนาคารกสิกรไทย">ธนาคารกสิกรไทย</option>
                  <option value="ธนาคารไทยพาณิชย์">ธนาคารไทยพาณิชย์</option>
                  <option value="ธนาคารกรุงไทย">ธนาคารกรุงไทย</option>
                  <option value="ธนาคารกรุงศรีอยุธยา">ธนาคารกรุงศรีอยุธยา</option>
                  <option value="ธนาคารทหารไทยธนชาต">ธนาคารทหารไทยธนชาต</option>
                  <option value="ธนาคารออมสิน">ธนาคารออมสิน</option>
                  <option value="ธนาคารธนชาต">ธนาคารธนชาต</option>
                </select>
              </div>
            </div>

            {/* Account Number */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                เลขที่บัญชี
              </label>
              <div className="relative">
                <CreditCard
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={bankInfo.accountNumber}
                  onChange={(e) =>
                    handleBankChange("accountNumber", e.target.value)
                  }
                  placeholder="XXX-X-XXXXX-X"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Account Name */}
            <div>
              <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
                ชื่อบัญชี
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={bankInfo.accountName}
                  onChange={(e) =>
                    handleBankChange("accountName", e.target.value)
                  }
                  placeholder="ชื่อ-นามสกุล ตามบัญชี"
                  className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
                />
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">i</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-blue-900 font-medium mb-1">
                    ข้อมูลของคุณปลอดภัย
                  </p>
                  <p className="text-xs text-blue-700">
                    ข้อมูลบัญชีธนาคารของคุณจะถูกเข้ารหัสและใช้เฉพาะสำหรับการโอนเงินค่าโดยสารเท่านั้น
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <button
          onClick={handleNext}
          disabled={!isStepValid()}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
            isStepValid()
              ? "bg-[#104AB7] text-white hover:bg-[#0D3A92] shadow-lg"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {currentStep === totalSteps ? (
            <>
              เสร็จสิ้น
              <CheckCircle2 size={20} />
            </>
          ) : (
            <>
              ถัดไป
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}