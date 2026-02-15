import React from "react";
import { TouchableOpacity, Text, TouchableOpacityProps } from "react-native";

interface BrandButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: "primary" | "secondary";
}

export default function BrandButton({ title, variant = "primary", className = "", ...props }: BrandButtonProps) {
    const bgColor = variant === "primary" ? "bg-[#24304F]" : "bg-[#CAD6FF]";
    const textColor = variant === "primary" ? "text-white" : "text-[#24304F]";

    return (
        <TouchableOpacity
            className={`${bgColor} rounded-full py-5 items-center shadow-lg shadow-blue-200 ${className}`}
            activeOpacity={0.8}
            {...props}
        >
            <Text className={`${textColor} text-2xl font-bold`}>{title}</Text>
        </TouchableOpacity>
    );
}
