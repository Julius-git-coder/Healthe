import React from "react";
import { View, Text, TextInput, TextInputProps } from "react-native";

interface BrandInputProps extends TextInputProps {
    label?: string;
    containerClassName?: string;
}

export default function BrandInput({ label, containerClassName = "", ...props }: BrandInputProps) {
    return (
        <View className={`mb-4 ${containerClassName}`}>
            {label && <Text className="text-xl font-semibold mb-2 ml-1">{label}</Text>}
            <View className="bg-blue-50 rounded-2xl px-4 py-4 border border-transparent focus:border-brand-light">
                <TextInput
                    placeholderTextColor="#94a3b8"
                    className="text-lg"
                    {...props}
                />
            </View>
        </View>
    );
}
