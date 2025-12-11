import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Welcome">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    navigation.navigate("Eligibility");
  };

  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + Spacing["2xl"],
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
      >
        <View style={styles.heroSection}>
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Feather name="credit-card" size={48} color={Colors.light.deepBlue} />
            </View>
            <View style={styles.targetOverlay}>
              <Feather name="target" size={28} color={Colors.light.skyBlue} />
            </View>
          </View>

          <ThemedText style={styles.title}>Find Your Ideal Card</ThemedText>
          <ThemedText style={styles.subtitle}>
            Stop guessing. Get the credit card that maximizes your spending.
          </ThemedText>
        </View>

        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Feather name="check-circle" size={20} color={Colors.light.success} />
            </View>
            <ThemedText style={styles.featureText}>
              Check eligibility instantly
            </ThemedText>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Feather name="trending-up" size={20} color={Colors.light.success} />
            </View>
            <ThemedText style={styles.featureText}>
              Match cards to your spending
            </ThemedText>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Feather name="award" size={20} color={Colors.light.success} />
            </View>
            <ThemedText style={styles.featureText}>
              Get the best rewards for you
            </ThemedText>
          </View>
        </View>

        <AnimatedPressable
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[styles.ctaButton, animatedStyle]}
        >
          <ThemedText style={styles.ctaText}>Find my Credit Card</ThemedText>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </AnimatedPressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing["2xl"],
    justifyContent: "space-between",
  },
  heroSection: {
    alignItems: "center",
    marginTop: Spacing["4xl"],
  },
  iconContainer: {
    position: "relative",
    marginBottom: Spacing["3xl"],
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.light.lightBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  targetOverlay: {
    position: "absolute",
    bottom: -5,
    right: -5,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.light.deepBlue,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.text,
    textAlign: "center",
    paddingHorizontal: Spacing.lg,
  },
  featureList: {
    gap: Spacing.lg,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.backgroundDefault,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  featureIcon: {
    marginRight: Spacing.md,
  },
  featureText: {
    fontSize: 15,
    color: Colors.light.text,
    flex: 1,
  },
  ctaButton: {
    backgroundColor: Colors.light.skyBlue,
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
