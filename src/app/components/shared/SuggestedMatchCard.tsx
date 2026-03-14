import { MapPin, Star, Clock, User } from "lucide-react";
import { RouteMatchBadge } from "./RouteMatchBadge";

interface SuggestedMatchCardProps {
  id: number;
  name: string;
  avatar?: string;
  rating?: number;
  pickup: string;
  destination: string;
  time?: string;
  price?: number;
  matchPercentage: number;
  type: "passenger" | "trip";
  onClick?: () => void;
}

export function SuggestedMatchCard({
  id,
  name,
  avatar,
  rating,
  pickup,
  destination,
  time,
  price,
  matchPercentage,
  type,
  onClick,
}: SuggestedMatchCardProps) {
  // Generate initials from name
  const getInitials = (name: string) => {
    const words = name.split(" ");
    if (words.length >= 2) {
      return words[0][0] + words[1][0];
    }
    return name.substring(0, 2);
  };

  // Generate color based on name
  const getAvatarColor = (name: string) => {
    const colors = [
      "from-blue-400 to-blue-600",
      "from-purple-400 to-purple-600",
      "from-pink-400 to-pink-600",
      "from-green-400 to-green-600",
      "from-yellow-400 to-yellow-600",
      "from-red-400 to-red-600",
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-lg hover:border-[#104AB7] transition-all cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1">
          {/* Avatar */}
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div
              className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarColor(
                name
              )} flex items-center justify-center text-white font-bold text-sm`}
            >
              {getInitials(name)}
            </div>
          )}

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-800 truncate">{name}</h3>
            {rating && (
              <div className="flex items-center gap-1 mt-0.5">
                <Star
                  size={12}
                  className="text-[#FFC107] fill-[#FFC107]"
                />
                <span className="text-xs font-medium text-gray-600">
                  {rating.toFixed(1)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Match Badge */}
        <RouteMatchBadge percentage={matchPercentage} size="small" />
      </div>

      {/* Route Info */}
      <div className="space-y-2 mb-3">
        {/* Pickup */}
        <div className="flex items-start gap-2">
          <div className="w-5 h-5 rounded-full border-2 border-[#104AB7] bg-white flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500">รับ</p>
            <p className="text-sm font-medium text-gray-800 truncate">
              {pickup}
            </p>
          </div>
        </div>

        {/* Destination */}
        <div className="flex items-start gap-2">
          <MapPin size={20} className="text-[#104AB7] flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500">ปลายทาง</p>
            <p className="text-sm font-medium text-gray-800 truncate">
              {destination}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        {time && (
          <div className="flex items-center gap-1 text-gray-600">
            <Clock size={14} />
            <span className="text-xs font-medium">{time}</span>
          </div>
        )}
        {price && (
          <div className="text-[#104AB7] font-bold text-lg">฿{price}</div>
        )}
        {!time && !price && (
          <div className="flex items-center gap-1 text-gray-500">
            <User size={14} />
            <span className="text-xs">
              {type === "passenger" ? "ผู้โดยสาร" : "ทริป"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
