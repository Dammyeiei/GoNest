import { TrendingUp, Zap } from "lucide-react";

interface RouteMatchBadgeProps {
  percentage: number;
  size?: "small" | "medium" | "large";
  showIcon?: boolean;
}

export function RouteMatchBadge({
  percentage,
  size = "medium",
  showIcon = true,
}: RouteMatchBadgeProps) {
  const getColor = () => {
    if (percentage >= 90) return "bg-green-500";
    if (percentage >= 75) return "bg-blue-500";
    if (percentage >= 60) return "bg-yellow-500";
    return "bg-gray-400";
  };

  const getTextColor = () => {
    if (percentage >= 90) return "text-green-700";
    if (percentage >= 75) return "text-blue-700";
    if (percentage >= 60) return "text-yellow-700";
    return "text-gray-700";
  };

  const getBgColor = () => {
    if (percentage >= 90) return "bg-green-50 border-green-200";
    if (percentage >= 75) return "bg-blue-50 border-blue-200";
    if (percentage >= 60) return "bg-yellow-50 border-yellow-200";
    return "bg-gray-50 border-gray-200";
  };

  const sizeClasses = {
    small: "text-xs px-2 py-1",
    medium: "text-sm px-3 py-1.5",
    large: "text-base px-4 py-2",
  };

  const iconSizes = {
    small: 12,
    medium: 14,
    large: 16,
  };

  return (
    <div
      className={`flex items-center gap-1.5 ${sizeClasses[size]} ${getBgColor()} ${getTextColor()} rounded-full font-bold shadow-sm border whitespace-nowrap`}
    >
      {showIcon && <Zap size={iconSizes[size]} className={getTextColor()} />}
      <span>Match {percentage}%</span>
    </div>
  );
}