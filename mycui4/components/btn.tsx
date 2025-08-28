import React from "react";
import { Text, TouchableOpacity, ActivityIndicator } from "react-native";
// import { SvgProps } from "react-native-svg";

interface ButtonProps {
  title: string;
  variant?: "primary" | "secondary" | "dark";
  onPress?: () => void;
//   Icon?: React.FC<SvgProps>;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export default function Btn({
  title,
  variant = "primary",
  onPress,
//   Icon,
  className,
  disabled = false,
  loading = false,
}: ButtonProps) {
  const btnVariant =
    disabled || loading
      ? "bg-gray-300 border-gray-400"
      : variant === "primary"
      ? "bg-white border border-gray-700"
      : variant === "secondary"
      ? "bg-[#FF1663]"
      : "bg-black";

  const textVariant =
    disabled || loading
      ? "text-gray-500"
      : variant === "primary"
      ? "text-black"
      : "text-white";

  return (
    <TouchableOpacity
      className={`flex flex-row justify-center items-center py-2 px-8 gap-3 rounded-full mb-2 mx-2 mt-2 ${btnVariant} `}
      onPress={disabled || loading ? undefined : onPress}
      disabled={disabled || loading}
    >
      <Text className={`text-center text-lg  ${className} ${textVariant}`}>
        {title}
      </Text>
      {/* {loading ? (
        <ActivityIndicator size="small" color="#FF1663" />
      ) : (
        Icon && <Icon width={24} height={24} className="mr-2" />
      )} */}
    </TouchableOpacity>
  );
}
