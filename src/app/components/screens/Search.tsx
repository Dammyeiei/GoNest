import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  MapPin,
  Star,
  Clock,
  Users,
  Map,
  List,
  SlidersHorizontal,
  X,
  Calendar,
  DollarSign,
  Repeat,
  Search as SearchIcon,
  UserCircle,
  Zap,
  MessageCircle,
  Music,
  Cigarette,
  ArrowUpDown,
  Loader2,
  Bell,
  BellRing,
  Crown,
  Check,
  Car,
  Bike,
} from "lucide-react";
import mapImage from "../../../assets/e643e6731d9e47c2c3a0af43df54be15a7e57941.png";
import { RouteMatchBadge } from "../shared/RouteMatchBadge";
import { api } from "../../../utils/api";

export function Search() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [showFilters, setShowFilters] = useState(false);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [provinceInputFocused, setProvinceInputFocused] = useState(false);
  const [selectedGender, setSelectedGender] = useState<"" | "ชาย" | "หญิง" | "LGBTQ+">("");
  const [preferences, setPreferences] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string[]>([]); // Changed to array for multiple selection
  const [hasSearched, setHasSearched] = useState(false);
  const [trips, setTrips] = useState<any[]>([]);
  const [allTrips, setAllTrips] = useState<any[]>([]); // add this
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Alert/Notification states (Premium feature)
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [alertCreated, setAlertCreated] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);

  // Demo user ID (in real app, get from auth)
  const userId = "demo_user_001";

  // Load initial trips on component mount
  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.getTrips();
      if (response.success) {
        setTrips(response.trips);
        setAllTrips(response.trips); // keep original list
        console.log("Loaded trips:", response.trips.length);
      }
    } catch (err: any) {
      console.error("Error loading trips:", err);
      setError(err.message || "ไม่สามารถโหลดข้อมูลทริปได้");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);

      const response = await api.search({
        userId,
        from: origin,
        to: destination,
        date: selectedDate,
        preferences,
        sortBy,
      });

      if (response.success) {
        setTrips(response.trips);
        console.log("Search completed:", response.trips.length, "trips found");
      }
    } catch (err: any) {
      console.error("Error searching trips:", err);
      setError(err.message || "การค้นหาล้มเหลว");
    } finally {
      setLoading(false);
    }
  };

  // Calculate match percentage for each trip
  const calculateMatchPercentage = (trip: typeof trips[0]) => {
    let matchScore = 0;
    
    // Origin match (40%)
    if (origin && trip.from.toLowerCase().includes(origin.toLowerCase())) {
      matchScore += 40;
    }
    
    // Destination match (40%)
    if (destination && trip.to.toLowerCase().includes(destination.toLowerCase())) {
      matchScore += 40;
    }
    
    // Gender preference match (10%)
    if (selectedGender && trip.driverGender && trip.driverGender === selectedGender) {
      matchScore += 10;
    }
    
    // Date match (10%)
    if (!selectedDate || trip.date === selectedDate) {
      matchScore += 10;
    }
    
    return matchScore;
  };

  const getCarModelDisplay = (trip: any) => {
    // Hardcode driver_nattida to always show as a motorcycle (for demo data)
    if (trip.driverId === "driver_nattida") return "Yamaha NMAX";
    return trip.carModel || "ไม่ระบุ";
  };

  const isMotorcycle = (trip: any) => {
    if (trip.driverId === "driver_nattida") return true;
    const model = getCarModelDisplay(trip).toLowerCase();
    return (
      model.includes("มอเตอร์ไซค์") ||
      model.includes("motorcycle") ||
      model.includes("bike")
    );
  };

  const filteredTrips = trips
    .filter((trip) => {
      // ถ้ากรอกต้นทาง ให้ต้อง match
      if (origin.trim()) {
        if (!trip.from?.toLowerCase().includes(origin.trim().toLowerCase())) {
          return false;
        }
      }

      // ถ้ากรอกปลายทาง ให้ต้อง match
      if (destination.trim()) {
        if (!trip.to?.toLowerCase().includes(destination.trim().toLowerCase())) {
          return false;
        }
      }

      // วันที่ต้องตรง (ถ้ามี)
      if (selectedDate && trip.date !== selectedDate) return false;

      // จังหวัด (ถ้ามี)
      if (selectedProvince.trim()) {
        if (!trip.province) return false;
        if (
          !trip.province
            .toLowerCase()
            .includes(selectedProvince.trim().toLowerCase())
        ) {
          return false;
        }
      }

      // เพศผู้ขับ (ถ้ามี)
      if (selectedGender) {
        if (!trip.driverGender) return false;
        if (trip.driverGender !== selectedGender) return false;
      }

      // preferences (ถ้ามี) ต้อง match ทุกตัว
      if (
        preferences.length > 0 &&
        (!trip.preferences ||
          !preferences.every((p) => trip.preferences.includes(p)))
      ) {
        return false;
      }

      return true;
    })
    .map((trip) => ({
      ...trip,
      matchPercentage: Math.min(100, calculateMatchPercentage(trip)),
    }))
    .sort((a, b) => b.matchPercentage - a.matchPercentage); // เรียงจาก match มากไปน้อย

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} className="text-[#0c1a3c]" />
          </button>
          <h1 className="text-2xl font-bold text-[#0c1a3c]">ค้นหา</h1>
        </div>

        {/* Search Input */}
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 bg-[#FFC107] rounded-full"></div>
            <input
              type="text"
              placeholder="ต้นทาง"
              className="flex-1 outline-none bg-transparent text-[#0c1a3c]"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
          </div>
          <div className="h-px bg-gray-200 ml-6 mb-3"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 bg-[#2F80ED] rounded-full"></div>
            <input
              type="text"
              placeholder="ปลายทาง"
              className="flex-1 outline-none bg-transparent text-[#0c1a3c]"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
          
          {/* Search Button */}
          <button
            onClick={handleSearch}
            disabled={!origin && !destination}
            className={`w-full py-3.5 rounded-xl font-bold text-base shadow-md transition-all flex items-center justify-center gap-2 ${
              origin || destination
                ? "bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white hover:shadow-lg"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <SearchIcon size={20} />
            ค้นหา
          </button>
        </div>

        {/* View Toggle & Filter */}
        <div className="flex items-center justify-between">
          <div className="flex bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setViewMode("list")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                viewMode === "list"
                  ? "bg-white text-[#0c1a3c] shadow-sm"
                  : "text-gray-600"
              }`}
            >
              <List size={18} />
              <span className="text-sm font-medium">รายการ</span>
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                viewMode === "map"
                  ? "bg-white text-[#0c1a3c] shadow-sm"
                  : "text-gray-600"
              }`}
            >
              <Map size={18} />
              <span className="text-sm font-medium">แผนที่</span>
            </button>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8] text-white rounded-xl flex items-center gap-2 shadow-sm"
          >
            <SlidersHorizontal size={18} />
            <span className="text-sm font-medium">ตัวกรอง</span>
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white mx-6 mt-4 rounded-2xl p-5 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#0c1a3c] text-lg">ตัวกรอง</h3>
            <button
              onClick={() => setShowFilters(false)}
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-5">
            {/* Province Filter - จังหวัด */}
            <div className="relative">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <MapPin size={16} />
                จังหวัด
              </label>
              <input
                type="text"
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                onFocus={() => setProvinceInputFocused(true)}
                onBlur={() => setTimeout(() => setProvinceInputFocused(false), 200)}
                placeholder="พิมพ์ชื่อจังหวัด..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#2F80ED] text-gray-700"
              />
              
              {/* Autocomplete Dropdown */}
              {provinceInputFocused && selectedProvince && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                  {["กระบี่", "กรุงเทพมหานคร", "กาญจนบุรี", "กาฬสินธุ์", "กำแพงเพชร", "ขอนแก่น", "จันทบุรี", "ฉะเชิงเทรา", "ชลบุรี", "ชัยนาท", "ชัยภูมิ", "ชุมพร", "เชียงราย", "เชียงใหม่", "ตรัง", "ตราด", "ตาก", "นครนายก", "นครปฐม", "นครพนม", "นครราชสีมา", "นครศรีธรรมราช", "นครสวรรค์", "นนทบุรี", "นราธิวาส", "น่าน", "บึงกาฬ", "บุรีรัมย์", "ปทุมธานี", "ประจวบคีรีขันธ์", "ปราจีนบุรี", "ปัตตานี", "พระนครศรีอยุธยา", "พะเยา", "พังงา", "พัทลุง", "พิจิตร", "พิษณุโลก", "เพชรบุรี", "เพชรบูรณ์", "แพร่", "ภูเก็ต", "มหาสารคาม", "มุกดาหาร", "แม่ฮ่องสอน", "ยโสธร", "ยะลา", "ร้อยเอ็ด", "ระนอง", "ระยอง", "ราชบุรี", "ลพบุรี", "ลำปาง", "ลำพูน", "เลย", "ศรีสะเกษ", "สกลนคร", "สงขลา", "สตูล", "สมุทรปราการ", "สมุทรสงคราม", "สมุทรสาคร", "สระแก้ว", "สระบุรี", "สิงห์บุรี", "สุโขทัย", "สุพรรณบุรี", "สุราษฎร์ธานี", "สุรินทร์", "หนองคาย", "หนองบัวลำภู", "อ่างทอง", "อำนาจเจริญ", "อุดรธานี", "อุตรดิตถ์", "อุทัยธานี", "อุบลราชธานี"]
                    .filter(province => province.includes(selectedProvince))
                    .map(province => (
                      <button
                        key={province}
                        onClick={() => {
                          setSelectedProvince(province);
                          setProvinceInputFocused(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors text-gray-700 border-b border-gray-100 last:border-0"
                      >
                        {province}
                      </button>
                    ))}
                </div>
              )}
            </div>

            {/* Date Filter - วันที่ */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Calendar size={16} />
                วันที่
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#2F80ED] text-gray-700"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Gender Filter - เพศผู้ขับ */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <UserCircle size={16} />
                เพศผู้ขับ
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "", label: "ทั้งหมด" },
                  { id: "ชาย", label: "ชาย" },
                  { id: "หญิง", label: "หญิง" },
                  { id: "LGBTQ+", label: "LGBTQ+" },
                ].map((option) => {
                  const isSelected = selectedGender === option.id;
                  return (
                    <button
                      key={option.id || "all"}
                      onClick={() =>
                        setSelectedGender(
                          option.id as "" | "ชาย" | "หญิง" | "LGBTQ+"
                        )
                      }
                      className={`px-3 py-3 rounded-xl font-medium text-sm transition-all text-center ${
                        isSelected
                          ? "bg-[#2F80ED] text-white shadow-md"
                          : "bg-gray-50 text-gray-700 border border-gray-200 hover:border-[#2F80ED]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sort By - เรียงตาม */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <ArrowUpDown size={16} />
                เรียงตาม
              </label>
              <div className="grid grid-cols-2 gap-2">
                {([
                  { id: "earliest_departure", label: "เวลาออกเดินทางเร็วที่สุด" },
                  { id: "lowest_price", label: "ราคาต่ำที่สุด" },
                  { id: "closest_departure", label: "เวลาออกเดินทางใกล้ที่สุด" },
                  { id: "closest_arrival", label: "เวลาถึงที่หมายใกล้ที่สุด" },
                ]).map((option) => {
                  const isSelected = sortBy.includes(option.id);
                  return (
                  <button
                    key={option.id}
                    onClick={() => {
                      if (isSelected) {
                        setSortBy(sortBy.filter(s => s !== option.id));
                      } else {
                        setSortBy([...sortBy, option.id]);
                      }
                    }}
                    className={`px-3 py-3 rounded-xl font-medium text-sm transition-all text-left ${
                      isSelected
                        ? "bg-[#2F80ED] text-white shadow-md"
                        : "bg-gray-50 text-gray-700 border border-gray-200 hover:border-[#2F80ED]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex-1">{option.label}</span>
                    </div>
                  </button>
                  );
                })}
              </div>
            </div>

            {/* Preferences - ความชอบในการเดินทาง */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-3 block">
                ความชอบในการเดินทาง
              </label>
              <div className="space-y-2">
                {([
                  { id: "conversation", label: "ชื่นชอบความสงบ", icon: MessageCircle },
                  { id: "music", label: "เพลิดเพลินกับเสียงเพลง", icon: Music },
                  { id: "nosmoking", label: "ปลอดบุหรี่", icon: Cigarette },
                ]).map((pref) => {
                  const Icon = pref.icon;
                  const isSelected = preferences.includes(pref.id);
                  return (
                    <button
                      key={pref.id}
                      onClick={() => {
                        if (isSelected) {
                          setPreferences(preferences.filter(p => p !== pref.id));
                        } else {
                          setPreferences([...preferences, pref.id]);
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                        isSelected
                          ? "bg-[#2F80ED] text-white shadow-md"
                          : "bg-gray-50 text-gray-700 border border-gray-200 hover:border-[#2F80ED]"
                      }`}
                    >
                      <Icon size={18} className={isSelected ? "text-white" : "text-gray-500"} />
                      <span className="text-sm font-medium flex-1">{pref.label}</span>

                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                setOrigin("");
                setDestination("");
                setSelectedDate("");
                setSelectedGender("");
                setSortBy([]); // Changed to empty array
                setSelectedProvince("");
                setPreferences([]);
                setHasSearched(false);
                setTrips(allTrips); // reset list
                setError(null);
              }}
              className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              ล้างตัวกรอง
            </button>
          </div>
        </div>
      )}

      {/* Map View */}
      {viewMode === "map" && (
        <div className="px-6 mt-4">
          <div className="bg-gray-200 rounded-2xl overflow-hidden relative h-96">
            {/* Real Map Image */}
            <img
              src={mapImage}
              alt="Map"
              className="w-full h-full object-cover"
            />
            
            {/* Map Pins - Mock */}
            <div className="absolute top-20 left-20 w-6 h-6 bg-[#FFC107] rounded-full border-4 border-white shadow-lg"></div>
            <div className="absolute bottom-20 right-20 w-6 h-6 bg-[#0c1a3c] rounded-full border-4 border-white shadow-lg"></div>
          </div>
          
          <p className="text-sm text-gray-600 mt-2 text-center">
            พบ {filteredTrips.length} ทริปในเส้นทางนี้
          </p>
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="px-6 mt-4 space-y-4">
          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 size={48} className="text-[#2F80ED] animate-spin mb-3" />
              <p className="text-gray-600 font-medium">กำลังโหลดข้อมูล...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center">
              <p className="text-red-600 font-medium">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                รีโหลดหน้า
              </button>
            </div>
          )}

          {/* Content - Show when not loading */}
          {!loading && !error && (
            <>
              {/* Smart Match Section - Show all trips when no search performed */}
              {!hasSearched && (!origin && !destination) && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap size={22} className="text-[#C0C0C0]" />
                    <h2 className="text-xl font-bold text-gray-800">Smart Match</h2>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">
                    แนะนำสำหรับคุณ • {filteredTrips.length} ทริป
                  </p>

                  <div className="space-y-4">
                    {filteredTrips.slice(0, 5).map((trip: any) => (
                      <div
                        key={trip.id}
                        onClick={() => navigate(`/trip/${trip.id}`, { state: { matchPercentage: trip.matchPercentage } })}
                        className="bg-white rounded-3xl p-5 shadow-lg cursor-pointer transition-all transform hover:scale-[1.02] border-2 border-gray-200"
                      >
                        {/* Driver Info */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-14 h-14 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                              {trip.driverId?.charAt(0).toUpperCase() || "D"}
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-900 text-lg">{trip.driverId || "คนขับ"}</h3>
                              <div className="flex items-center gap-1.5">
                                <Star size={15} className="text-[#FFC107] fill-[#FFC107]" />
                                <span className="text-sm font-bold text-gray-700">4.8</span>
                                <span className="text-xs text-gray-400 ml-1 flex items-center gap-1">
                                  •
                                  {isMotorcycle(trip) ? (
                                    <Bike size={14} className="text-gray-500" />
                                  ) : (
                                    <Car size={14} className="text-gray-500" />
                                  )}
                                  {getCarModelDisplay(trip)}
                                </span>
                              </div>
                              {trip.driverGender && (
                                <div className="mt-1.5">
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                    {trip.driverGender === "ชาย" && "👨 ชาย"}
                                    {trip.driverGender === "หญิง" && "👩 หญิง"}
                                    {trip.driverGender === "LGBTQ+" && "🌈 LGBTQ+"}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500 mb-0.5">ราคา</p>
                            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8]">
                              ฿{trip.price}
                            </p>
                          </div>
                        </div>

                        {/* Route Info */}
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 mb-4 border border-gray-200">
                          <div className="flex items-center gap-2 mb-3">
                            <MapPin size={16} className="text-[#2F80ED]" />
                            <span className="text-xs font-bold text-[#2F80ED] uppercase tracking-wide">เส้นทาง</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <div className="w-3 h-3 bg-[#FFC107] rounded-full"></div>
                              <span className="font-bold text-gray-900">{trip.from}</span>
                            </div>
                            <div className="ml-1.5 border-l-2 border-dashed border-gray-300 h-4"></div>
                            <div className="flex items-center gap-3">
                              <div className="w-3 h-3 bg-[#2F80ED] rounded-full"></div>
                              <span className="font-bold text-gray-900">{trip.to}</span>
                            </div>
                          </div>
                        </div>

                        {/* Time & Seats */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
                            <Clock size={16} className="text-[#2F80ED]" />
                            <span className="text-sm font-bold text-gray-900">{trip.time}</span>
                          </div>
                          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
                            <Users size={16} className="text-[#FFC107]" />
                            <span className="text-sm font-bold text-gray-900">เหลือ {trip.availableSeats} ที่</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {filteredTrips.length === 0 && (
                    <div className="text-center py-12">
                      <MapPin size={48} className="text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">ยังไม่มีทริปในระบบ</p>
                      <p className="text-sm text-gray-400 mt-1">รอสักครู่...</p>
                    </div>
                  )}
                  
                  <div className="h-px bg-gray-200 my-6"></div>
                </div>
              )}

              {/* Search Results */}
              {(hasSearched || origin || destination) && (
                <>
                  {filteredTrips.length > 0 ? (
                    <>
                      {/* Smart Match Header for Search Results */}
                      <div className="flex items-center gap-2 mb-3">
                        <Zap size={22} className="text-[#C0C0C0]" />
                        <h2 className="text-xl font-bold text-gray-800">Smart Match</h2>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4">
                        {filteredTrips.length} ทริป
                      </p>
                  
                      {filteredTrips.map((trip: any, index: number) => {
                        // Top match (highest percentage) always gets purple border
                        const isTopMatch = index === 0 && filteredTrips.length > 0;
                        const isHighMatch = trip.matchPercentage >= 90;
                        const isMediumMatch = trip.matchPercentage >= 80 && trip.matchPercentage < 90;
                        
                        return (
                        <div
                          key={trip.id}
                          onClick={() => navigate(`/trip/${trip.id}`, { state: { matchPercentage: trip.matchPercentage } })}
                          className={`bg-white rounded-3xl p-5 shadow-lg cursor-pointer transition-all transform hover:scale-[1.02] relative overflow-hidden ${
                            isTopMatch || isHighMatch
                              ? "border-3 border-purple-500 shadow-2xl shadow-purple-500/30" 
                              : isMediumMatch
                              ? "border-2 border-blue-400 shadow-xl shadow-blue-400/20"
                              : "border-2 border-gray-200"
                          }`}
                        >
                          {/* Decorative gradient for top/high match */}
                          {(isTopMatch || isHighMatch) && (
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"></div>
                          )}

                          {/* Match Badge - Show prominently when there's a search query */}
                          {(origin || destination) && trip.matchPercentage > 0 && (
                            <div className="mb-4 relative z-10">
                              <RouteMatchBadge percentage={trip.matchPercentage} size="large" />
                            </div>
                          )}

                          {/* Driver Info & Price */}
                          <div className="flex items-start justify-between mb-4 relative z-10">
                            <div className="flex items-center gap-3 flex-1">
                              <div className="w-14 h-14 bg-gradient-to-br from-[#FFC107] to-[#FFD54F] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                {trip.driverId?.charAt(0).toUpperCase() || "D"}
                              </div>
                              <div>
                                <h3 className="font-bold text-gray-900 text-lg">{trip.driverId || "คนขับ"}</h3>
                                <div className="flex items-center gap-1.5">
                                  <Star size={15} className="text-[#FFC107] fill-[#FFC107]" />
                                  <span className="text-sm font-bold text-gray-700">4.8</span>
                                  <span className="text-xs text-gray-400 ml-1 flex items-center gap-1">
                                    •
                                    {isMotorcycle(trip) ? (
                                      <Bike size={14} className="text-gray-500" />
                                    ) : (
                                      <Car size={14} className="text-gray-500" />
                                    )}
                                    {getCarModelDisplay(trip)}
                                  </span>
                                </div>
                                {trip.driverGender && (
                                  <div className="mt-1.5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                      {trip.driverGender === "ชาย" && "👨 ชาย"}
                                      {trip.driverGender === "หญิง" && "👩 หญิง"}
                                      {trip.driverGender === "LGBTQ+" && "🌈 LGBTQ+"}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-500 mb-0.5">ราคา</p>
                              <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2F80ED] to-[#1e5cb8]">
                                ฿{trip.price}
                              </p>
                            </div>
                          </div>

                          {/* Route */}
                          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 mb-4 border border-gray-200 relative z-10">
                            <div className="flex items-center gap-2 mb-3">
                              <MapPin size={16} className="text-[#2F80ED]" />
                              <span className="text-xs font-bold text-[#2F80ED] uppercase tracking-wide">เส้นทาง</span>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-[#FFC107] rounded-full"></div>
                                <span className="font-bold text-gray-900">{trip.from}</span>
                              </div>
                              <div className="ml-1.5 border-l-2 border-dashed border-gray-300 h-4"></div>
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-[#2F80ED] rounded-full"></div>
                                <span className="font-bold text-gray-900">{trip.to}</span>
                              </div>
                            </div>
                          </div>

                          {/* Time & Seats */}
                          <div className="flex items-center justify-between relative z-10">
                            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
                              <Clock size={16} className="text-[#2F80ED]" />
                              <span className="text-sm font-bold text-gray-900">{trip.time}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
                              <Users size={16} className="text-[#FFC107]" />
                              <span className="text-sm font-bold text-gray-900">เหลือ {trip.availableSeats} ที่นั่ง</span>
                            </div>
                          </div>
                        </div>
                        );
                      })}

                      {filteredTrips.length === 0 && (
                        <div className="text-center py-12">
                          <MapPin size={48} className="text-gray-300 mx-auto mb-3" />
                          <p className="text-gray-500 font-medium">ไม่พบทริปที่ตรงกับเงื่อนไข</p>
                          <p className="text-sm text-gray-400 mt-1">ลองปรับตัวกรองหรือเปลี่ยนวันที่</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <MapPin size={48} className="text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">ไม่พบทริปที่ตรงกับเงื่อนไข</p>
                      <p className="text-sm text-gray-400 mt-1">ลองปรับตัวกรองหรือเปลี่ยนวันที่</p>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}