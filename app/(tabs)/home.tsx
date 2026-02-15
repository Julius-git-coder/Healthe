import React from "react";
import {
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import { Stack } from "expo-router";
import CategoryIcon from "../../components/home/CategoryIcon";

export default function HomeScreen() {
    return (
        <SafeAreaView className="flex-1 bg-slate-50">
            <ScrollView
                className="flex-1 px-6"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }}
            >
                {/* Header */}
                <View className="flex-row items-center justify-between mt-6 mb-8">
                    <View>
                        <Text className="text-gray-500 text-lg">Hello,</Text>
                        <Text className="text-3xl font-bold text-[#24304F]">Julius Dagana</Text>
                    </View>
                    <TouchableOpacity className="bg-brand-light p-3 rounded-2xl relative">
                        <Ionicons name="notifications-outline" size={24} color="#24304F" />
                        <View className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
                    </TouchableOpacity>
                </View>

                {/* Search Bar */}
                <View className="bg-blue-50 rounded-2xl flex-row items-center px-4 py-4 mb-8">
                    <Ionicons name="search-outline" size={24} color="#64748b" />
                    <TextInput
                        placeholder="Search for specialists, records..."
                        placeholderTextColor="#94a3b8"
                        className="flex-1 ml-3 text-lg"
                    />
                    <TouchableOpacity>
                        <Ionicons name="options-outline" size={24} color="#24304F" />
                    </TouchableOpacity>
                </View>

                {/* Quick Actions / Categories */}
                <View className="mb-8">
                    <View className="flex-row justify-between items-center mb-6">
                        <Text className="text-2xl font-bold text-gray-800">Explore Services</Text>
                        <TouchableOpacity>
                            <Text className="text-[#24304F] font-semibold">See All</Text>
                        </TouchableOpacity>
                    </View>
                    <View className="flex-row justify-between">
                        <CategoryIcon name="stethoscope" label="General" color="#3b82f6" />
                        <CategoryIcon name="tooth" label="Dental" color="#10b981" />
                        <CategoryIcon name="eye" label="Eye Care" color="#f59e0b" />
                        <CategoryIcon name="baby" label="Paediatric" color="#ef4444" />
                    </View>
                </View>

                {/* Upcoming Appointment Card */}
                <View className="mb-8">
                    <Text className="text-2xl font-bold text-gray-800 mb-6">Upcoming Appointment</Text>
                    <View className="bg-[#24304F] rounded-3xl p-6 shadow-xl shadow-blue-200">
                        <View className="flex-row items-center mb-6">
                            <View className="w-16 h-16 bg-[#3a4a75] rounded-2xl items-center justify-center">
                                <Ionicons name="person" size={32} color="white" />
                            </View>
                            <View className="ml-4 flex-1">
                                <Text className="text-white text-xl font-bold">Dr. Sarah Johnson</Text>
                                <Text className="text-brand-light text-base">Senior Dermatologist</Text>
                            </View>
                            <TouchableOpacity className="bg-white/20 p-2 rounded-xl">
                                <Ionicons name="chatbubble-ellipses" size={24} color="white" />
                            </TouchableOpacity>
                        </View>
                        <View className="bg-white/10 rounded-2xl flex-row justify-between p-4">
                            <View className="flex-row items-center">
                                <Ionicons name="calendar-outline" size={20} color="white" />
                                <Text className="text-white ml-2 font-medium">Monday, Oct 25</Text>
                            </View>
                            <View className="flex-row items-center">
                                <Ionicons name="time-outline" size={20} color="white" />
                                <Text className="text-white ml-2 font-medium">10:30 AM</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Top Specialists */}
                <View className="mb-8">
                    <View className="flex-row justify-between items-center mb-6">
                        <Text className="text-2xl font-bold text-gray-800">Top Specialists</Text>
                        <TouchableOpacity>
                            <Text className="text-[#24304F] font-semibold">See All</Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-6 px-6">
                        <DoctorCard name="Dr. Marcus" specialty="Cardiologist" rating="4.9" />
                        <DoctorCard name="Dr. Elena" specialty="Neurologist" rating="4.8" />
                        <DoctorCard name="Dr. James" specialty="Orthopedic" rating="4.7" />
                    </ScrollView>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
function DoctorCard({ name, specialty, rating }: { name: string; specialty: string; rating: string }) {
    return (
        <View className="bg-white border border-gray-100 rounded-3xl p-4 mr-4 w-44 shadow-sm">
            <View className="w-24 h-24 bg-gray-100 rounded-2xl self-center mb-3 items-center justify-center">
                <Ionicons name="person" size={48} color="#cbd5e1" />
            </View>
            <Text className="font-bold text-gray-800 text-center text-xl">{name}</Text>
            <Text className="text-gray-500 text-center text-base mb-2">{specialty}</Text>
            <View className="flex-row items-center justify-center bg-yellow-50 py-1 px-3 rounded-xl">
                <Ionicons name="star" size={16} color="#f59e0b" />
                <Text className="ml-1 text-[#f59e0b] font-bold text-sm">{rating}</Text>
            </View>
        </View>
    );
}
