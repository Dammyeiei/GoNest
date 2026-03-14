import { useState } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff, Phone, Mail } from "lucide-react";
import logoImage from "../../../assets/e7c6ed347a7947014ab67be5184670eace5e56de.png";

export function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"social" | "form">("form");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - go directly to home
    navigate("/home");
  };

  const handleSocialLogin = (provider: string) => {
    // Simulate social login - go directly to home
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12">
      {/* Logo */}
      <div className="mb-8 text-center">
        <img 
          src={logoImage} 
          alt="GoNest Logo" 
          className="w-40 h-40 mx-auto object-contain"
        />
      </div>

      {/* Tagline */}
      <div className="mb-12 text-center">
        <h2 className="text-2xl font-bold text-[#0c1a3c] mb-2">ยินดีต้อนรับสู่ GoNest</h2>
        
      </div>

      {/* Main Content */}
      <div className="w-full max-w-md">
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Phone/Email Input */}
          <div>
            <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
              เบอร์โทรศัพท์หรืออีเมล
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="กรอกเบอร์โทรหรืออีเมล"
                className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 pl-12 pr-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-[#0c1a3c] text-sm font-medium mb-2">
              รหัสผ่าน
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="กรอกรหัสผ่าน"
                className="w-full bg-gray-50 text-[#0c1a3c] border border-gray-300 rounded-xl py-4 px-4 pr-12 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#104AB7] focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0c1a3c]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 bg-white text-[#104AB7] focus:ring-2 focus:ring-[#104AB7]"
              />
              <span className="text-[#0c1a3c] text-sm">จดจำฉันไว้</span>
            </label>
            <button
              type="button"
              className="text-[#104AB7] text-sm font-medium hover:underline"
            >
              ลืมรหัสผ่าน?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#104AB7] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#0D3A92] transition-colors shadow-lg"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-gray-500 text-sm">หรือ</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Social Login */}
        <div className="space-y-3">
          {/* Google Login */}
          <button
            onClick={() => handleSocialLogin("google")}
            className="w-full bg-white border border-gray-300 text-gray-800 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>เข้าสู่ระบบด้วย Google</span>
          </button>

          {/* Apple Login */}
          <button
            onClick={() => handleSocialLogin("apple")}
            className="w-full bg-black text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-gray-900 transition-colors shadow-lg"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <span>เข้าสู่ระบบด้วย Apple</span>
          </button>
        </div>

        {/* Create Account */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-3">ยังไม่มีบัญชี?</p>
          <button
            onClick={() => navigate("/register")}
            className="text-[#104AB7] font-semibold text-lg hover:underline"
          >
            สมัครสมาชิก
          </button>
        </div>
      </div>
    </div>
  );
}