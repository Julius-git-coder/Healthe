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

export default function SignupScreen() {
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
                    <TouchableOpacity className="p-2" onPress={() => router.back()}>
                        <Ionicons name="chevron-back" size={28} color="#2563eb" />
                    </TouchableOpacity>
                    <View className="flex-1 items-center mr-10">
                        <Text className="text-3xl font-bold text-blue-600">New Account</Text>
                    </View>
                </View>

                {/* Form Fields */}
                <View className="space-y-6">
                    {/* Full Name */}
                    <View className="mb-4">
                        <Text className="text-xl font-semibold mb-2 ml-1">Full name</Text>
                        <View className="bg-blue-50 rounded-2xl px-4 py-4 border border-transparent focus:border-blue-400">
                            <TextInput
                                placeholder="example@example.com"
                                placeholderTextColor="#94a3b8"
                                className="text-lg"
                            />
                        </View>
                    </View>

                    {/* Password */}
                    <View className="mb-4">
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

                    {/* Email */}
                    <View className="mb-4">
                        <Text className="text-xl font-semibold mb-2 ml-1">Email</Text>
                        <View className="bg-blue-50 rounded-2xl px-4 py-4 border border-transparent focus:border-blue-400">
                            <TextInput
                                placeholder="example@example.com"
                                placeholderTextColor="#94a3b8"
                                keyboardType="email-address"
                                className="text-lg"
                            />
                        </View>
                    </View>

                    {/* Mobile Number */}
                    <View className="mb-4">
                        <Text className="text-xl font-semibold mb-2 ml-1">Mobile Number</Text>
                        <View className="bg-blue-50 rounded-2xl px-4 py-4 border border-transparent focus:border-blue-400">
                            <TextInput
                                placeholder="example@example.com"
                                placeholderTextColor="#94a3b8"
                                keyboardType="phone-pad"
                                className="text-lg"
                            />
                        </View>
                    </View>

                    {/* Date Of Birth */}
                    <View className="mb-6">
                        <Text className="text-xl font-semibold mb-2 ml-1">Date Of Birth</Text>
                        <View className="bg-blue-50 rounded-2xl px-4 py-4 border border-transparent focus:border-blue-400">
                            <TextInput
                                placeholder="DD / MM /YYY"
                                placeholderTextColor="#3b82f6"
                                className="text-lg text-blue-500"
                            />
                        </View>
                    </View>
                </View>

                {/* Terms and Privacy */}
                <View className="items-center mb-6">
                    <Text className="text-gray-500 text-center text-sm">
                        By continuing, you agree to
                    </Text>
                    <View className="flex-row">
                        <TouchableOpacity>
                            <Text className="text-blue-500 text-sm">Terms of Use </Text>
                        </TouchableOpacity>
                        <Text className="text-gray-500 text-sm">and </Text>
                        <TouchableOpacity>
                            <Text className="text-blue-500 text-sm">Privacy Policy.</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Sign Up Button */}
                <TouchableOpacity className="bg-blue-600 rounded-full py-5 items-center shadow-lg shadow-blue-200 mb-6">
                    <Text className="text-white text-2xl font-bold">Sign Up</Text>
                </TouchableOpacity>

                {/* Social Sign Up */}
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

                {/* Login Footer */}
                <View className="flex-row justify-center mt-4">
                    <Text className="text-gray-500 text-base">already have an account? </Text>
                    <TouchableOpacity onPress={() => router.push("/login")}>
                        <Text className="text-blue-600 font-semibold text-base">Log in</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
