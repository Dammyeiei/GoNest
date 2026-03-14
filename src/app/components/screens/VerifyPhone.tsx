import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Phone } from "lucide-react";
import logoImage from "../../../assets/e7c6ed347a7947014ab67be5184670eace5e56de.png";

export function VerifyPhone() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Auto focus first input
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    if (!/^\d*$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto verify when all filled
    if (newOtp.every(digit => digit !== "") && index === 5) {
      setTimeout(() => handleVerify(newOtp.join("")), 300);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) {
      return;
    }

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);

    // Focus last filled input
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();

    // Auto verify if complete
    if (pastedData.length === 6) {
      setTimeout(() => handleVerify(pastedData), 300);
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    
    // Reset OTP and countdown
    setOtp(["", "", "", "", "", ""]);
    setCountdown(60);
    setCanResend(false);
    inputRefs.current[0]?.focus();
    
    // Simulate resend
    alert("ส่ง OTP ใหม่แล้ว");
  };

  const handleVerify = (code?: string) => {
    const otpCode = code || otp.join("");
    if (otpCode.length !== 6) {
      alert("กรุณากรอก OTP ให้ครบ 6 หลัก");
      return;
    }
    
    // Simulate verification
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c1a3c] via-[#1a2e5a] to-[#0c1a3c] flex flex-col px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
        <h1 className="text-2xl font-bold text-white">ยืนยันเบอร์โทรศัพท์</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src={logoImage} 
            alt="GoNest Logo" 
            className="w-32 h-32 object-contain mx-auto"
          />
        </div>

        {/* Phone Icon */}
        <div className="w-20 h-20 bg-[#FFC107] rounded-full flex items-center justify-center mb-6 shadow-lg">
          <Phone size={36} className="text-[#0c1a3c]" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white text-center mb-3">
          ยืนยันตัวตน
        </h2>

        {/* Description */}
        <p className="text-gray-300 text-center mb-8 leading-relaxed">
          กรุณากรอกรหัส OTP 6 หลัก<br />
          ที่ส่งไปยังเบอร์โทรศัพท์<br />
          <span className="text-[#FFC107] font-semibold">0XX-XXX-XXXX</span>
        </p>

        {/* OTP Input */}
        <div className="flex gap-3 mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className="w-12 h-14 bg-white/10 text-white text-center text-2xl font-bold border-2 border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] transition-all"
            />
          ))}
        </div>

        {/* Resend OTP */}
        <div className="text-center mb-6">
          {canResend ? (
            <button
              onClick={handleResend}
              className="text-[#FFC107] font-semibold hover:underline"
            >
              ส่ง OTP อีกครั้ง
            </button>
          ) : (
            <p className="text-gray-400">
              ส่ง OTP อีกครั้งใน{" "}
              <span className="text-white font-semibold">
                {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, "0")}
              </span>
            </p>
          )}
        </div>

        {/* Verify Button */}
        <button
          onClick={() => handleVerify()}
          disabled={otp.some(digit => digit === "")}
          className="w-full bg-[#FFC107] text-[#0c1a3c] py-4 rounded-xl font-bold text-lg hover:bg-[#FFD54F] transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ยืนยัน
        </button>

        {/* Help Text */}
        <p className="text-gray-400 text-sm text-center mt-6">
          ไม่ได้รับ OTP?{" "}
          <button className="text-[#FFC107] hover:underline">
            ติดต่อฝ่ายสนับสนุน
          </button>
        </p>
      </div>
    </div>
  );
}