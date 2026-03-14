import { useState } from "react";
import { ArrowLeft, Share2, Users, MapPin, Clock, CheckCircle, Copy, MessageCircle, Mail } from "lucide-react";
import { useNavigate } from "react-router";

export function ShareTrip() {
  const navigate = useNavigate();
  const [isSharing, setIsSharing] = useState(false);
  const [shareMethod, setShareMethod] = useState<"link" | "contacts" | null>(null);

  // Mock trip data
  const tripData = {
    from: "หอใน F1",
    to: "ซอยคชพล",
    date: "วันนี้",
    time: "08:10 น.",
    driver: "สารา จอห์นสัน",
    carModel: "Honda Civic",
    licensePlate: "กข 1234",
  };

  const shareLink = "https://gonest.app/track/abc123xyz";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    alert("คัดลอกลิงก์แล้ว!");
  };

  const handleShareNative = () => {
    if (navigator.share) {
      navigator.share({
        title: "ติดตามทริป GoNest",
        text: `กำลังเดินทางจาก ${tripData.from} ไป ${tripData.to} เวลา ${tripData.time}`,
        url: shareLink,
      }).catch(() => {
        handleCopyLink();
      });
    } else {
      handleCopyLink();
    }
  };

  const quickContacts = [
    { name: "แม่", phone: "081-234-5678", avatar: "ม" },
    { name: "พี่ชาย", phone: "089-876-5432", avatar: "พ" },
    { name: "เพื่อน", phone: "062-111-2222", avatar: "เ" },
  ];

  const handleSendToContact = (contact: { name: string; phone: string }) => {
    // In real app, this would send SMS
    alert(`ส่งลิงก์ไปยัง ${contact.name} (${contact.phone}) แล้ว`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white px-6 pt-12 pb-8 rounded-b-3xl shadow-2xl relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-bold">แชร์ทริป</h1>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-4">
            <Share2 size={32} className="text-white" />
            <div>
              <p className="font-semibold text-lg">แชร์ตำแหน่งเรียลไทม์</p>
              <p className="text-white/80 text-sm">ให้คนใกล้ชิดติดตามการเดินทางของคุณ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Trip Info */}
        <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">รายละเอียดทริป</h3>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={16} className="text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">จาก</p>
                <p className="font-semibold text-gray-800">{tripData.from}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={16} className="text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">ไป</p>
                <p className="font-semibold text-gray-800">{tripData.to}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t">
              <Clock size={18} className="text-gray-400" />
              <span className="text-sm text-gray-600">
                {tripData.date} • {tripData.time}
              </span>
            </div>

            <div className="bg-purple-50 rounded-xl p-3 border border-purple-200">
              <div className="flex items-center gap-2 mb-1">
                <Users size={16} className="text-purple-600" />
                <p className="text-xs text-purple-700 font-semibold">คนขับ</p>
              </div>
              <p className="font-semibold text-gray-800">{tripData.driver}</p>
              <p className="text-sm text-gray-600">
                {tripData.carModel} • {tripData.licensePlate}
              </p>
            </div>
          </div>
        </div>

        {/* Share Methods */}
        <div>
          <h3 className="font-bold text-gray-800 mb-4">เลือกวิธีการแชร์</h3>

          {/* Share Link */}
          <button
            onClick={() => setShareMethod("link")}
            className={`w-full bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all border-2 ${
              shareMethod === "link" ? "border-purple-600" : "border-gray-100"
            } text-left mb-3`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Share2 size={24} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-0.5">แชร์ลิงก์</p>
                  <p className="text-sm text-gray-600">ส่งลิงก์ผ่านแอปต่างๆ</p>
                </div>
              </div>
              {shareMethod === "link" && (
                <CheckCircle size={24} className="text-purple-600" />
              )}
            </div>
          </button>

          {/* Quick Contacts */}
          <button
            onClick={() => setShareMethod("contacts")}
            className={`w-full bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all border-2 ${
              shareMethod === "contacts" ? "border-purple-600" : "border-gray-100"
            } text-left`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Users size={24} className="text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-0.5">ผู้ติดต่อฉุกเฉิน</p>
                  <p className="text-sm text-gray-600">ส่งให้คนใกล้ชิดทันที</p>
                </div>
              </div>
              {shareMethod === "contacts" && (
                <CheckCircle size={24} className="text-purple-600" />
              )}
            </div>
          </button>
        </div>

        {/* Share Link Section */}
        {shareMethod === "link" && (
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-5 border border-purple-200 animate-fadeIn">
            <h4 className="font-semibold text-gray-800 mb-3">ลิงก์ติดตามทริป</h4>
            
            <div className="bg-white rounded-xl p-4 mb-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-2 break-all">{shareLink}</p>
              <button
                onClick={handleCopyLink}
                className="w-full bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
              >
                <Copy size={18} />
                คัดลอกลิงก์
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleShareNative}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
              >
                <MessageCircle size={18} />
                LINE
              </button>
              <button
                onClick={handleShareNative}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
              >
                <Mail size={18} />
                SMS
              </button>
            </div>
          </div>
        )}

        {/* Quick Contacts Section */}
        {shareMethod === "contacts" && (
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-5 border border-orange-200 animate-fadeIn">
            <h4 className="font-semibold text-gray-800 mb-3">เลือกผู้รับ</h4>
            
            <div className="space-y-3">
              {quickContacts.map((contact, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-4 border border-gray-200 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                      {contact.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{contact.name}</p>
                      <p className="text-sm text-gray-600">{contact.phone}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSendToContact(contact)}
                    className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
                  >
                    ส่ง
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/emergency-contacts")}
              className="w-full mt-3 bg-white text-orange-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors border border-orange-200"
            >
              จัดการผู้ติดต่อฉุกเฉิน
            </button>
          </div>
        )}

        {/* Start Sharing Button */}
        {shareMethod && (
          <button
            onClick={() => {
              setIsSharing(true);
              setTimeout(() => {
                alert("เริ่มแชร์ทริปแล้ว! คนที่คุณเลือกสามารถติดตามตำแหน่งของคุณได้แล้ว");
              }, 500);
            }}
            disabled={isSharing}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSharing ? (
              <>
                <CheckCircle size={24} />
                กำลังแชร์...
              </>
            ) : (
              <>
                <Share2 size={24} />
                เริ่มแชร์ทริป
              </>
            )}
          </button>
        )}

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <MapPin size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-blue-800 font-semibold text-sm mb-1">
                การแชร์ตำแหน่งเรียลไทม์
              </p>
              <p className="text-blue-700 text-xs leading-relaxed">
                ผู้รับจะเห็นตำแหน่งของคุณแบบเรียลไทม์ตลอดทริป และจะหยุดอัตโนมัติเมื่อทริปสิ้นสุด
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
