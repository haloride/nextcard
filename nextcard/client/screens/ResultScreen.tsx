import React, { useMemo } from "react";
import { StyleSheet, View, ScrollView, Pressable } from "react-native";
import { useNavigation, useRoute, RouteProp, CommonActions } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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
import {
  filterEligibleCards,
  filterByCategory,
  getTopRecommendation,
  CardRecommendation,
} from "@/data/cards";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Result">;
type ResultRouteProp = RouteProp<RootStackParamList, "Result">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function ResultScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ResultRouteProp>();
  const scale = useSharedValue(1);

  const { age, monthlyIncome, employmentType, spendingCategory, existingCards } = route.params;

  const recommendation = useMemo<CardRecommendation | null>(() => {
    const eligibleCards = filterEligibleCards({ age, monthlyIncome, employmentType });
    const categoryCards = filterByCategory(eligibleCards, spendingCategory);
    
    let finalCards = categoryCards;
    if (categoryCards.length === 0) {
      finalCards = eligibleCards;
    }

    return getTopRecommendation(finalCards, monthlyIncome, existingCards);
  }, [age, monthlyIncome, employmentType, spendingCategory, existingCards]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handleStartOver = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Welcome" }],
      })
    );
  };

  const handleSeeAllCards = () => {
    navigation.navigate("AllCards", {
      age,
      monthlyIncome,
      employmentType,
      spendingCategory,
      existingCards,
    });
  };

  if (!recommendation) {
    return (
      <ThemedView style={styles.container}>
        <View
          style={[
            styles.content,
            {
              paddingTop: headerHeight + Spacing["2xl"],
              paddingBottom: insets.bottom + Spacing["2xl"],
            },
          ]}
        >
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Feather name="alert-circle" size={48} color={Colors.light.textSecondary} />
            </View>
            <ThemedText style={styles.emptyTitle}>No Cards Found</ThemedText>
            <ThemedText style={styles.emptyText}>
              Unfortunately, we couldn't find any cards matching your criteria. Try adjusting your preferences.
            </ThemedText>
            <AnimatedPressable
              onPress={handleStartOver}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={[styles.ctaButton, animatedStyle]}
            >
              <ThemedText style={styles.ctaText}>Start Over</ThemedText>
            </AnimatedPressable>
          </View>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + Spacing["2xl"],
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <View style={styles.titleRow}>
            <Feather name="award" size={28} color={Colors.light.deepBlue} />
            <ThemedText style={styles.sectionTitle}>
              Your Top Card Match
            </ThemedText>
          </View>
          <ThemedText style={styles.sectionSubtitle}>
            Based on your spending habits and eligibility
          </ThemedText>
        </View>

        <View style={styles.cardTile}>
          <View style={styles.scoreBadge}>
            <ThemedText style={styles.scoreText}>{recommendation.displayScore}</ThemedText>
            <ThemedText style={styles.scoreLabel}>/10</ThemedText>
          </View>

          <View style={styles.cardImagePlaceholder}>
            <Feather name="credit-card" size={64} color={Colors.light.skyBlue} />
          </View>

          <ThemedText style={styles.bankName}>{recommendation.bankName}</ThemedText>
          <ThemedText style={styles.cardName}>{recommendation.cardName}</ThemedText>

          <View style={styles.benefitTag}>
            <Feather name="zap" size={16} color={Colors.light.deepBlue} />
            <ThemedText style={styles.benefitText}>
              Why this is your match: {recommendation.multiplierCategory}
            </ThemedText>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>Base Reward</ThemedText>
              <ThemedText style={styles.statValue}>{recommendation.baseRewardRate}</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>Joining Fee</ThemedText>
              <ThemedText style={styles.statValue}>
                {recommendation.joiningFees === 0 ? "Free" : `₹${recommendation.joiningFees.toLocaleString("en-IN")}`}
              </ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>Category</ThemedText>
              <ThemedText style={styles.statValue} numberOfLines={1}>
                {recommendation.category}
              </ThemedText>
            </View>
          </View>
        </View>

        <AnimatedPressable
          onPress={() => {}}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[styles.ctaButton, animatedStyle]}
        >
          <ThemedText style={styles.ctaText}>Learn More & Apply</ThemedText>
          <Feather name="external-link" size={18} color="#FFFFFF" />
        </AnimatedPressable>

        <Pressable onPress={handleSeeAllCards} style={styles.secondaryLink}>
          <ThemedText style={styles.secondaryLinkText}>
            See All Recommended Cards
          </ThemedText>
        </Pressable>

        <Pressable onPress={handleStartOver} style={styles.startOverLink}>
          <Feather name="refresh-cw" size={16} color={Colors.light.textSecondary} />
          <ThemedText style={styles.startOverText}>Start Over</ThemedText>
        </Pressable>
      </ScrollView>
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
  },
  scrollContent: {
    paddingHorizontal: Spacing["2xl"],
    flexGrow: 1,
  },
  headerSection: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.light.deepBlue,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
  cardTile: {
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: "center",
    marginBottom: Spacing["2xl"],
    elevation: 3,
  },
  scoreBadge: {
    position: "absolute",
    top: -15,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.light.skyBlue,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },
  scoreText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  scoreLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: -4,
  },
  cardImagePlaceholder: {
    width: 200,
    height: 120,
    backgroundColor: Colors.light.lightBlue,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
    marginTop: Spacing.md,
  },
  bankName: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  cardName: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.deepBlue,
    marginBottom: Spacing.lg,
    textAlign: "center",
  },
  benefitTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.lightBlue,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  benefitText: {
    fontSize: 13,
    color: Colors.light.deepBlue,
    fontWeight: "500",
    flex: 1,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statLabel: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.light.border,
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
  secondaryLink: {
    alignItems: "center",
    paddingVertical: Spacing.lg,
  },
  secondaryLinkText: {
    fontSize: 14,
    color: Colors.light.skyBlue,
    fontWeight: "500",
  },
  startOverLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  startOverText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyIcon: {
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: Colors.light.deepBlue,
    marginBottom: Spacing.md,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: Spacing["2xl"],
    paddingHorizontal: Spacing.xl,
  },
});
