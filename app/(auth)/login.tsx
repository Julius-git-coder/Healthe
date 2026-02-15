import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import BrandButton from "../../components/ui/BrandButton";
import BrandInput from "../../components/ui/BrandInput";

export default function LoginScreen() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView
                className="flex-1 px-6"
                contentContainerStyle={{ paddingBottom: 40 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View className="flex-row items-center mt-6 mb-8">
                    <TouchableOpacity className="p-2" onPress={() => router.replace("/")}>
                        <Ionicons name="chevron-back" size={28} color="#24304F" />
                    </TouchableOpacity>
                    <View className="flex-1 items-center mr-10">
                        <Text className="text-3xl font-bold text-[#24304F] ml-10">Log In</Text>
                    </View>
                </View>

                {/* Welcome Section */}
                <View className="mb-8">
                    <Text className="text-4xl font-bold text-[#24304F] mb-2">Welcome</Text>
                    <Text className="text-gray-500 text-lg leading-6">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </Text>
                </View>

                {/* Form Fields */}
                <View className="space-y-6">
                    <BrandInput
                        label="Email or Mobile Number"
                        placeholder="example@example.com"
                    />

                    <View className="mb-2">
                        <Text className="text-xl font-semibold mb-2 ml-1">Password</Text>
                        <View className="bg-blue-50 rounded-2xl px-4 py-4 flex-row items-center border border-transparent focus:border-brand-light">
                            <TextInput
                                placeholder="*************"
                                placeholderTextColor="#94a3b8"
                                secureTextEntry={!showPassword}
                                className="text-lg flex-1"
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <Ionicons
                                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                                    size={24}
                                    color="#64748b"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Forget Password */}
                    <TouchableOpacity className="items-end mb-8">
                        <Text className="text-[#24304F] font-medium">Forget Password</Text>
                    </TouchableOpacity>
                </View>

                <BrandButton
                    title="Log In"
                    onPress={() => router.replace("/(tabs)/home")}
                    className="mb-6"
                />

                {/* Social Section */}
                <View className="items-center mb-6">
                    <Text className="text-gray-500 mb-4">or sign up with</Text>
                    <View className="flex-row space-x-10">
                        <TouchableOpacity className="bg-[#CAD6FF] p-4 rounded-full w-16 h-16 items-center justify-center">
                            <FontAwesome name="google" size={28} color="#24304F" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-[#CAD6FF] p-4 rounded-full w-16 h-16 items-center justify-center">
                            <FontAwesome name="facebook" size={28} color="#24304F" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-[#CAD6FF] p-4 rounded-full w-16 h-16 items-center justify-center">
                            <FontAwesome name="apple" size={28} color="#24304F" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-[#CAD6FF] p-4 rounded-full w-16 h-16 items-center justify-center">
                            <MaterialCommunityIcons name="fingerprint" size={32} color="#24304F" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Footer */}
                <View className="flex-row justify-center mt-4">
                    <Text className="text-gray-500 text-base">Don't have an account? </Text>
                    <TouchableOpacity onPress={() => router.push("/signup")}>
                        <Text className="text-[#24304F] font-semibold text-base">Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
