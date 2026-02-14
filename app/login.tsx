import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
} from "react-native";
import { Ionicons, FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";

export default function LoginScreen() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-white">
            <Stack.Screen options={{ headerShown: false }} />
            <ScrollView
                className="flex-1 px-6"
                contentContainerStyle={{ paddingBottom: 40 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View className="flex-row items-center mt-6 mb-8">
                    <TouchableOpacity className="p-2" onPress={() => router.replace("/")}>
                        <Ionicons name="chevron-back" size={28} color="#2563eb" />
                    </TouchableOpacity>
                    <View className="flex-1 items-center mr-10">
                        <Text className="text-3xl font-bold text-blue-600 ml-10">Log In</Text>
                    </View>
                </View>

                {/* Welcome Section */}
                <View className="mb-8">
                    <Text className="text-4xl font-bold text-blue-600 mb-2">Welcome</Text>
                    <Text className="text-gray-500 text-lg leading-6">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </Text>
                </View>

                {/* Form Fields */}
                <View className="space-y-6">
                    {/* Email or Mobile */}
                    <View className="mb-4">
                        <Text className="text-xl font-semibold mb-2 ml-1">Email or Mobile Number</Text>
                        <View className="bg-blue-50 rounded-2xl px-4 py-4 border border-transparent focus:border-blue-400">
                            <TextInput
                                placeholder="example@example.com"
                                placeholderTextColor="#94a3b8"
                                className="text-lg"
                            />
                        </View>
                    </View>

                    {/* Password */}
                    <View className="mb-2">
                        <Text className="text-xl font-semibold mb-2 ml-1">Password</Text>
                        <View className="bg-blue-50 rounded-2xl px-4 py-4 flex-row items-center border border-transparent focus:border-blue-400">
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
                        <Text className="text-blue-600 font-medium">Forget Password</Text>
                    </TouchableOpacity>
                </View>

                {/* Log In Button */}
                <TouchableOpacity className="bg-blue-600 rounded-full py-5 items-center shadow-lg shadow-blue-200 mb-6">
                    <Text className="text-white text-2xl font-bold">Log In</Text>
                </TouchableOpacity>

                {/* Social Section */}
                <View className="items-center mb-6">
                    <Text className="text-gray-500 mb-4">or sign up with</Text>
                    <View className="flex-row space-x-4">
                        <TouchableOpacity className="bg-blue-100 p-4 rounded-full w-16 h-16 items-center justify-center">
                            <FontAwesome name="google" size={28} color="#2563eb" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-blue-100 p-4 rounded-full w-16 h-16 items-center justify-center">
                            <FontAwesome name="facebook" size={28} color="#2563eb" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-blue-100 p-4 rounded-full w-16 h-16 items-center justify-center">
                            <MaterialCommunityIcons name="fingerprint" size={32} color="#2563eb" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Footer */}
                <View className="flex-row justify-center mt-4">
                    <Text className="text-gray-500 text-base">Don't have an account? </Text>
                    <TouchableOpacity onPress={() => router.push("/signup")}>
                        <Text className="text-blue-600 font-semibold text-base">Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
