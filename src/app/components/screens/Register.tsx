import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Eye, EyeOff, User, Phone, Mail, Lock, Check } from "lucide-react";
import logoImage from "../../../assets/e7c6ed347a7947014ab67be5184670eace5e56de.png";

export function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userType, setUserType] = useState<"passenger" | "driver">("passenger");
  const [acceptTerms, setAcceptTerms] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      alert("กรุณายอมรับข้อกำหนดและเงื่อนไข");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("รหัสผ่านไม่ตรงกัน");
      return;
    }
    // Navigate to verify phone
    navigate("/verify-phone");
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-white px-6 py-8 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft size={20} className="text-[#0c1a3c]" />
        </button>
        <h1 className="text-2xl font-bold text-[#0c1a3c]">สมัครสมาชิก</h1>
      </div>

      {/* Logo */}
      <div className="flex flex-col items-center justify-center mb-6">
        <img 
          src={logoImage} 
          alt="GoNest Logo" 
          className="w-28 h-28 object-contain"
        />
        
      </div>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
              ชื่อ
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                placeholder="ชื่อ"
                required
                className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-3 pl-10 pr-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
              นามสกุล
            </label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              placeholder="นามสกุล"
              required
              className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-3 px-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
            เบอร์โทรศัพท์
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="0XX-XXX-XXXX"
              required
              className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-3 pl-10 pr-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
            อีเมล
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="example@email.com"
              required
              className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-3 pl-10 pr-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
            รหัสผ่าน
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-3 pl-10 pr-10 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0c1a3c]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
            ยืนยันรหัสผ่าน
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-3 pl-10 pr-10 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0c1a3c]"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* User Type Selection */}
        <div>
          
          <div className="grid grid-cols-2 gap-3">
            
            
          </div>
        </div>

        {/* Terms & Conditions */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="relative flex-shrink-0 mt-0.5">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 bg-white text-[#104AB7] focus:ring-2 focus:ring-[#104AB7] cursor-pointer"
              />
              {acceptTerms && (
                <Check className="absolute top-0 left-0 w-5 h-5 text-[#104AB7] pointer-events-none" />
              )}
            </div>
            <span className="text-[#0c1a3c] text-sm leading-relaxed">
              ฉันยอมรับ{" "}
              <button type="button" className="text-[#104AB7] font-medium hover:underline">
                ข้อกำหนดและเงื่อนไข
              </button>{" "}
              และ{" "}
              <button type="button" className="text-[#104AB7] font-medium hover:underline">
                นโยบายความเป็นส่วนตัว
              </button>
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#104AB7] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#0D3A92] transition-colors shadow-lg mt-6"
        >
          สมัครสมาชิก
        </button>

        {/* Login Link */}
        <div className="text-center pt-4">
          <p className="text-gray-600 text-sm">
            มีบัญชีอยู่แล้ว?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-[#104AB7] font-semibold hover:underline"
            >
              เข้าสู่ระบบ
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}