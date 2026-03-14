import { useState } from "react";
import { useNavigate } from "react-router";
import { Database, Check, AlertCircle, Loader2, Zap } from "lucide-react";
import { api } from "../../../utils/api";

export function DatabaseSetup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const seedDatabase = async () => {
    try {
      setLoading(true);
      setStatus("idle");
      setMessage("");

      // First, check health
      console.log("Checking server health...");
      const healthCheck = await api.healthCheck();
      console.log("Health check result:", healthCheck);

      if (!healthCheck || healthCheck.status !== "ok") {
        throw new Error("Server health check failed");
      }

      // Seed data
      console.log("Seeding database...");
      const result = await api.seedData();
      console.log("Seed result:", result);

      if (result.success) {
        setStatus("success");
        setMessage(`สร้างข้อมูลตัวอย่างสำเร็จ ${result.count} ทริป!`);
        
        // Navigate to search page after 2 seconds
        setTimeout(() => {
          navigate("/search");
        }, 2000);
      }
    } catch (error: any) {
      console.error("Error seeding database:", error);
      setStatus("error");
      setMessage(error.message || "เกิดข้อผิดพลาดในการสร้างข้อมูล");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#2F80ED] to-[#1e5cb8] rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-lg">
              <Database size={40} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              ตั้งค่าฐานข้อมูล
            </h1>
            <p className="text-gray-600">
              สร้างข้อมูลตัวอย่างเพื่อเริ่มใช้งาน GoNest
            </p>
          </div>

          {/* Status Display */}
          {status === "success" && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-2xl p-4 flex items-start gap-3">
              <Check size={24} className="text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">สำเร็จ!</p>
                <p className="text-sm text-green-700">{message}</p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
              <AlertCircle size={24} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-900">เกิดข้อผิดพลาด</p>
                <p className="text-sm text-red-700">{message}</p>
              </div>
            </div>
          )}

          {/* Features List */}
          <div className="mb-8 space-y-3">
            <div className="flex items-start gap-3 text-gray-700">
              <Zap size={20} className="text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">AI Smart Matching</p>
                <p className="text-sm text-gray-600">วิเคราะห์และแนะนำทริปที่เหมาะสมที่สุด</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-gray-700">
              <Database size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">ข้อมูลตัวอย่าง</p>
                <p className="text-sm text-gray-600">5 ทริปพร้อมรายละเอียดครบถ้วน</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-gray-700">
              <Check size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">พร้อมใช้งานทันที</p>
                <p className="text-sm text-gray-600">ทดลองค้นหาและจองทริปได้ทันที</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={seedDatabase}
              disabled={loading || status === "success"}
              className={`w-full py-4 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 ${
                loading || status === "success"
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white hover:shadow-xl hover:scale-[1.02]"
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  กำลังสร้างข้อมูล...
                </>
              ) : status === "success" ? (
                <>
                  <Check size={20} />
                  เสร็จสิ้น
                </>
              ) : (
                <>
                  <Database size={20} />
                  สร้างข้อมูลตัวอย่าง
                </>
              )}
            </button>

            <button
              onClick={() => navigate("/search")}
              className="w-full py-4 rounded-xl font-medium text-base transition-all bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              ข้ามไป
            </button>
          </div>

          {/* Info */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs text-blue-800 text-center">
              ℹ️ ข้อมูลจะถูกเก็บใน Supabase Database
              <br />
              สามารถเพิ่มข้อมูลเองได้ในภายหลัง
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
