import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import Svg, { Path, G } from "react-native-svg";

const { width } = Dimensions.get("window");

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Stack.Screen options={{ headerShown: false }} />
      <View className="flex-1 items-center justify-center px-8">
        {/* Logo Section */}
        <View className="items-center mb-12">
          <View className="relative w-40 h-40 items-center justify-center">
            {/* Blue Cross Background */}
            <View className="absolute bg-blue-600 w-full h-1/3 rounded-full" />
            <View className="absolute bg-blue-600 w-1/3 h-full rounded-full" />

            {/* SVG Leaves */}
            <Svg height="80" width="80" viewBox="0 0 100 100">
              <G fill="white">
                <Path d="M50 50 C50 20 80 20 80 50 C80 80 50 80 50 50" />
                <Path d="M50 50 C20 50 20 80 50 80 C80 80 80 50 50 50" />
                <Path d="M50 50 C20 50 20 20 50 20 C50 50 50 50 50 50" />
              </G>
            </Svg>
          </View>

          <Text className="text-6xl text-blue-500 font-extralight mt-4" style={{ fontFamily: "System" }}>
            Skin
          </Text>
          <Text className="text-6xl text-blue-500 font-extralight -mt-2" style={{ fontFamily: "System" }}>
            Firts
          </Text>
          <Text className="text-blue-600 font-bold text-lg mt-2 tracking-widest">
            Dermatology Center
          </Text>
        </View>

        {/* Description Section */}
        <View className="mb-16">
          <Text className="text-gray-500 text-center text-lg leading-6 px-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="w-full space-y-4">
          <TouchableOpacity
            className="bg-blue-600 rounded-full py-5 items-center shadow-lg shadow-blue-200"
            onPress={() => router.push("/login")}
          >
            <Text className="text-white text-2xl font-bold">Log In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-blue-100 rounded-full py-5 items-center mt-4"
            onPress={() => router.push("/signup")}
          >
            <Text className="text-blue-600 text-2xl font-bold">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
