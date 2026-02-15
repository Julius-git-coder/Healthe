import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

interface CategoryIconProps {
    name: string;
    label: string;
    color: string;
}

export default function CategoryIcon({ name, label, color }: CategoryIconProps) {
    return (
        <TouchableOpacity className="items-center">
            <View
                className="w-16 h-16 rounded-3xl items-center justify-center mb-2"
                style={{ backgroundColor: `${color}15` }}
            >
                <FontAwesome5 name={name} size={24} color={color} />
            </View>
            <Text className="text-gray-600 font-medium">{label}</Text>
        </TouchableOpacity>
    );
}
