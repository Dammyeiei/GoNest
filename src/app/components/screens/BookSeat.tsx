import { ArrowLeft, MapPin, Calendar, Clock, Users, CreditCard, Wallet, Building2, CheckCircle, Loader } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useState } from "react";

export function BookSeat() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedSeats, setSelectedSeats] = useState(1);
  const [pickupPoint, setPickupPoint] = useState("สยาม");
  const [dropoffPoint, setDropoffPoint] = useState("หาดจอมเทียน");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const pricePerSeat = 250;
  const serviceFee = 25;
  const total = (pricePerSeat * selectedSeats) + serviceFee;

  const pickupOptions = [
    { id: "siam", name: "สยาม", detail: "BTS สยาม" },
    { id: "asoke", name: "อโศก", detail: "BTS อโศก / MRT สุขุมวิท" },
    { id: "sukhumvit", name: "สุขุมวิท", detail: "ถนนสุขุมวิท" },
  ];

  const dropoffOptions = [
    { id: "jomtien", name: "หาดจอมเทียน", detail: "หน้าหาด" },
    { id: "central", name: "เซ็นทรัลพัทยา", detail: "ห้างสรรพสินค้า" },
    { id: "walking", name: "วอล์คกิ้งสตรีท", detail: "ใจกลางพัทยา" },
  ];

  const handleRequestSeat = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingComplete(true);
    }, 2000);
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={56} className="text-green-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-3">คำขอส่งแล้ว!</h1>
          <p className="text-gray-600 mb-2">
            คำขอจองของคุณกำลังรอการตอบรับจากคนขับ
          </p>
          <p className="text-sm text-gray-500 mb-8">
            คุณจะได้รับการแจ้งเตือนเมื่อคนขับตอบรับคำขอ
          </p>

          <div className="bg-white rounded-2xl p-5 border border-gray-200 mb-6 text-left">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">สถานะ</span>
              <span className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-full">
                รอการตอบรับ
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">เส้นทาง</span>
                <span className="font-medium text-gray-800">กรุงเทพฯ → พัทยา</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">จำนวนที่นั่ง</span>
                <span className="font-medium text-gray-800">{selectedSeats} ที่นั่ง</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ราคารวม</span>
                <span className="font-bold text-[#0c1a3c]">฿{total}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/my-trips")}
            className="w-full bg-[#0c1a3c] text-white py-4 rounded-2xl font-semibold mb-3"
          >
            ดูทริปของฉัน
          </button>
          <button
            onClick={() => navigate("/home")}
            className="w-full bg-white text-gray-700 py-4 rounded-2xl font-semibold border border-gray-200"
          >
            กลับหน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 sticky top-0 z-10 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} className="text-gray-800" />
          </button>
          <h1 className="text-xl font-semibold text-gray-800">จองที่นั่ง</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Trip Info Card */}
        <div className="bg-gradient-to-br from-[#0c1a3c] to-[#1a2e5a] rounded-2xl p-5 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-full flex items-center justify-center text-white font-bold text-lg">
              ส
            </div>
            <div>
              <h3 className="font-semibold">สารา จอห์นสัน</h3>
              <p className="text-sm text-gray-300">Tesla Model 3 • ขาว</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-gray-300" />
              <span className="text-sm">15 มีนาคม 2569</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-gray-300" />
              <span className="text-sm">08:00 น. - 10:30 น.</span>
            </div>
          </div>
        </div>

        {/* Pickup Point */}
        

        {/* Dropoff Point */}
        

        {/* Number of Seats */}
        

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CreditCard size={20} className="text-[#FFC107]" />
            วิธีการชำระเงิน
          </h3>
          <div className="space-y-2">
            <label
              className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === "card"
                  ? "border-[#FFC107] bg-[#FFC107]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-5 h-5 accent-[#FFC107]"
              />
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <CreditCard size={20} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">บัตรเครดิต / เดบิต</p>
                <p className="text-sm text-gray-500">Visa, Mastercard</p>
              </div>
            </label>

            <label
              className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === "wallet"
                  ? "border-[#FFC107] bg-[#FFC107]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="wallet"
                checked={paymentMethod === "wallet"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-5 h-5 accent-[#FFC107]"
              />
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                <Wallet size={20} className="text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">กระเป๋าเงิน GoNest</p>
                <p className="text-sm text-gray-500">ยอดคงเหลือ: ฿1,250</p>
              </div>
            </label>

            <label
              className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === "bank"
                  ? "border-[#FFC107] bg-[#FFC107]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === "bank"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-5 h-5 accent-[#FFC107]"
              />
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <Building2 size={20} className="text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">โอนผ่านธนาคาร</p>
                <p className="text-sm text-gray-500">PromptPay, QR Code</p>
              </div>
            </label>
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4">สรุปราคา</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-gray-600">
              <span>ราคาต่อที่นั่ง</span>
              <span>฿{pricePerSeat}</span>
            </div>
            <div className="flex items-center justify-between text-gray-600">
              <span>จำนวนที่นั่ง</span>
              <span>× {selectedSeats}</span>
            </div>
            <div className="flex items-center justify-between text-gray-600">
              <span>ค่าบริการ</span>
              <span>฿{serviceFee}</span>
            </div>
            <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
              <span className="font-semibold text-gray-800">ยอดรวมทั้งหมด</span>
              <span className="text-2xl font-bold text-[#0c1a3c]">฿{total}</span>
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <p className="text-sm text-blue-800">
            💡 <strong>หมายเหตุ:</strong> คำขอของคุณจะถูกส่งให้คนขับพิจารณา คุณจะได้รับการแจ้งเตือนเมื่อคนขับตอบรับคำขอ การชำระเงินจะเกิดขึ้นหลังจากคนขับยืนยันการจอง
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 safe-area-bottom">
        <button
          onClick={handleRequestSeat}
          disabled={isSubmitting}
          className={`w-full py-4 rounded-2xl font-semibold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${
            isSubmitting
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-[#FFC107] text-[#0c1a3c] hover:bg-[#FFD54F]"
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader size={20} className="animate-spin" />
              กำลังส่งคำขอ...
            </>
          ) : (
            <>ส่งคำขอจองที่นั่ง</>
          )}
        </button>
      </div>
    </div>
  );
}
