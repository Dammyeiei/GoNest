import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, MapPin, ShieldCheck, XCircle } from "lucide-react";

export function LocationPermission() {
  const navigate = useNavigate();
  const [permissionState, setPermissionState] = useState<string>("loading");
  const [message, setMessage] = useState<string>("");

  const updatePermissionState = async () => {
    if (!navigator.permissions) {
      setPermissionState("unsupported");
      return;
    }

    try {
      const status = await navigator.permissions.query({ name: "geolocation" });
      setPermissionState(status.state);
      status.onchange = () => setPermissionState(status.state);
    } catch (err) {
      setPermissionState("unsupported");
    }
  };

  useEffect(() => {
    updatePermissionState();
  }, []);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setMessage("อุปกรณ์ของคุณไม่รองรับ GPS");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        setMessage("เปิดใช้ GPS สำเร็จแล้ว คุณสามารถใช้งานฟีเจอร์การเดินทางได้");
        setTimeout(() => setMessage(""), 4000);
        updatePermissionState();
      },
      () => {
        setMessage("กรุณาอนุญาตการเข้าถึงตำแหน่งจากบราวเซอร์ของคุณ");
        updatePermissionState();
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const revokeLocation = () => {
    setMessage(
      "หากต้องการปิด คุณสามารถปิดการเข้าถึงตำแหน่งได้จากการตั้งค่าแอปในอุปกรณ์"
    );
    setTimeout(() => setMessage(""), 4000);
  };

  const renderStatus = () => {
    if (permissionState === "loading") {
      return "กำลังตรวจสอบการตั้งค่า GPS...";
    }

    if (permissionState === "unsupported") {
      return "อุปกรณ์หรือบราวเซอร์ของคุณไม่รองรับการขอสิทธิ์ตำแหน่ง";
    }

    if (permissionState === "granted") {
      return "GPS ได้รับสิทธิ์แล้ว (พร้อมใช้งาน)";
    }

    if (permissionState === "prompt") {
      return "ยังไม่ได้ให้สิทธิ์ GPS";
    }

    if (permissionState === "denied") {
      return "ถูกปฏิเสธการเข้าถึงตำแหน่ง";
    }

    return "ไม่สามารถตรวจสอบสถานะสิทธิ์ได้";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white px-6 pt-12 pb-6 sticky top-0 z-20 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <ArrowLeft size={24} className="text-gray-800" />
          </button>
          <h1 className="text-xl font-semibold text-gray-800">สิทธิ์การเข้าถึงตำแหน่ง</h1>
        </div>
      </div>

      <div className="px-6 pt-6">
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
              <MapPin size={24} className="text-blue-500" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">ให้แอปเข้าถึงตำแหน่งของคุณ</h2>
              <p className="text-sm text-gray-600">
                เพื่อให้ระบบสามารถติดตามการเดินทาง และแสดงเส้นทางได้อย่างแม่นยำ
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2">
              {permissionState === "granted" ? (
                <ShieldCheck className="text-green-500" />
              ) : (
                <XCircle className="text-red-500" />
              )}
              <span className="text-sm font-medium text-gray-800">สถานะ: {renderStatus()}</span>
            </div>
          </div>

          {message && (
            <div className="mb-4 px-4 py-3 rounded-2xl bg-yellow-50 border border-yellow-200 text-sm text-yellow-800">
              {message}
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={requestLocation}
              className="w-full px-4 py-3 bg-[#2F80ED] text-white rounded-xl font-semibold hover:bg-[#1d5bb5] transition-all"
            >
              อนุญาตให้ใช้ตำแหน่ง
            </button>
            <button
              onClick={revokeLocation}
              className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
            >
              ปิดการเข้าถึงตำแหน่ง (แนะนำให้ทำจากการตั้งค่า)
            </button>
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <p className="mb-2 font-medium">เหตุผลที่เราต้องใช้ตำแหน่ง</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>แสดงเส้นทางการเดินทางแบบเรียลไทม์</li>
              <li>คำนวณเวลาถึงปลายทาง (ETA)</li>
              <li>ปรับปรุงความแม่นยำของแผนที่และตำแหน่งผู้โดยสาร</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
