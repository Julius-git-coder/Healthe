import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, useRouter, Link } from "expo-router";
import { Image } from "react-native";
import BrandButton from "../components/ui/BrandButton";

const { width } = Dimensions.get("window");

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-8">
        {/* Logo Section */}
        <View className="items-center mb-4 -mt-20">
          <Image
            source={require("../assets/images/brand-logo.png")}
            style={{ width: 150, height: 150 }}
            resizeMode="contain"
          />
          <Text className="text-4xl font-bold text-[#24304F] -mt-4">WellSync</Text>
        </View>

        {/* Description Section */}
        <Text className="text-center mt-6 text-gray-700 text-lg">
          Welcome to your personal health companion, designed to help you track your wellness, set goals, and stay motivated every day.
        </Text>

        {/* Action Buttons */}
        <View className="mt-14 w-full px-10">
          <BrandButton
            title="Login"
            onPress={() => router.push("/login")}
            className="mb-4"
          />

          <BrandButton
            title="Sign Up"
            variant="secondary"
            onPress={() => router.push("/signup")}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
