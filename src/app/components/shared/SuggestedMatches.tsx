import { SuggestedMatchCard } from "./SuggestedMatchCard";
import { Sparkles, TrendingUp } from "lucide-react";

interface Match {
  id: number;
  name: string;
  avatar?: string;
  rating?: number;
  pickup: string;
  destination: string;
  time?: string;
  price?: number;
  matchPercentage: number;
}

interface SuggestedMatchesProps {
  matches?: Match[];
  passengers?: Match[];
  type?: "passenger" | "trip";
  isDriverView?: boolean;
  onMatchClick?: (id: number) => void;
  title?: string;
  showHeader?: boolean;
}

export function SuggestedMatches({
  matches,
  passengers,
  type = "passenger",
  isDriverView = false,
  onMatchClick,
  title,
  showHeader = true,
}: SuggestedMatchesProps) {
  // Support both 'matches' and 'passengers' props for backward compatibility
  const items = (matches && Array.isArray(matches) ? matches : []) || 
                (passengers && Array.isArray(passengers) ? passengers : []) || 
                [];
  
  const defaultTitle =
    type === "passenger" ? "ผู้โดยสารที่แนะนำ" : "ทริปที่แนะนำ";

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {showHeader && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#2F80ED] to-[#104AB7] rounded-lg flex items-center justify-center">
              <Sparkles size={16} className="text-[#FFC700]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                {title || defaultTitle}
              </h2>
              <p className="text-xs text-gray-500">
                ตรงกับเส้นทางของคุณมากที่สุด
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[#2F80ED] text-sm font-medium">
            <TrendingUp size={16} />
            <span>{items.length}</span>
          </div>
        </div>
      )}

      {/* Matches Grid */}
      <div className="space-y-3">
        {items.map((match) => (
          <SuggestedMatchCard
            key={match.id}
            id={match.id}
            name={match.name}
            avatar={match.avatar}
            rating={match.rating}
            pickup={match.pickup}
            destination={match.destination}
            time={match.time}
            price={match.price}
            matchPercentage={match.matchPercentage}
            type={type}
            onClick={() => onMatchClick?.(match.id)}
          />
        ))}
      </div>

      {/* View All Button */}
      {items.length > 3 && (
        <button className="w-full py-3 text-[#2F80ED] font-semibold text-sm hover:bg-gray-50 rounded-xl border border-gray-200 transition-colors">
          ดูทั้งหมด ({items.length})
        </button>
      )}
    </div>
  );
}