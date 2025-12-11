import React, { useMemo } from "react";
import { StyleSheet, View, FlatList, Pressable } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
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
  getTopRecommendations,
  CardRecommendation,
} from "@/data/cards";

type AllCardsRouteProp = RouteProp<RootStackParamList, "AllCards">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CardItemProps {
  card: CardRecommendation;
  rank: number;
}

function CardItem({ card, rank }: CardItemProps) {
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

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.cardItem, animatedStyle]}
    >
      <View style={styles.rankBadge}>
        <ThemedText style={styles.rankText}>#{rank}</ThemedText>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View style={styles.cardInfo}>
            <ThemedText style={styles.bankName}>{card.bankName}</ThemedText>
            <ThemedText style={styles.cardName}>{card.cardName}</ThemedText>
          </View>
          <View style={styles.scoreBadge}>
            <ThemedText style={styles.scoreText}>{card.displayScore}</ThemedText>
          </View>
        </View>

        <View style={styles.benefitTag}>
          <Feather name="zap" size={14} color={Colors.light.deepBlue} />
          <ThemedText style={styles.benefitText} numberOfLines={1}>
            {card.multiplierCategory}
          </ThemedText>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Reward</ThemedText>
            <ThemedText style={styles.statValue}>{card.baseRewardRate}</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Fee</ThemedText>
            <ThemedText style={styles.statValue}>
              {card.joiningFees === 0 ? "Free" : `₹${card.joiningFees.toLocaleString("en-IN")}`}
            </ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Category</ThemedText>
            <ThemedText style={styles.statValue} numberOfLines={1}>
              {card.category}
            </ThemedText>
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
}

export default function AllCardsScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const route = useRoute<AllCardsRouteProp>();

  const { age, monthlyIncome, employmentType, spendingCategory, existingCards } = route.params;

  const recommendations = useMemo<CardRecommendation[]>(() => {
    const eligibleCards = filterEligibleCards({ age, monthlyIncome, employmentType });
    const categoryCards = filterByCategory(eligibleCards, spendingCategory);
    
    let finalCards = categoryCards;
    if (categoryCards.length === 0) {
      finalCards = eligibleCards;
    }

    return getTopRecommendations(finalCards, monthlyIncome, existingCards, 10);
  }, [age, monthlyIncome, employmentType, spendingCategory, existingCards]);

  const renderCardItem = ({ item, index }: { item: CardRecommendation; index: number }) => (
    <CardItem card={item} rank={index + 1} />
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={recommendations}
        keyExtractor={(item) => `${item.bankName}-${item.cardName}`}
        renderItem={renderCardItem}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.headerSection}>
            <ThemedText style={styles.headerTitle}>
              Top {recommendations.length} Recommendations
            </ThemedText>
            <ThemedText style={styles.headerSubtitle}>
              Ranked by value based on your spending
            </ThemedText>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="inbox" size={48} color={Colors.light.textSecondary} />
            <ThemedText style={styles.emptyText}>No recommendations found</ThemedText>
          </View>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  listContent: {
    paddingHorizontal: Spacing["2xl"],
  },
  headerSection: {
    marginBottom: Spacing.xl,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.light.deepBlue,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  cardItem: {
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    elevation: 2,
  },
  rankBadge: {
    backgroundColor: Colors.light.deepBlue,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    alignSelf: "flex-start",
    borderBottomRightRadius: BorderRadius.sm,
  },
  rankText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  cardContent: {
    padding: Spacing.lg,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  cardInfo: {
    flex: 1,
  },
  bankName: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardName: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.light.deepBlue,
  },
  scoreBadge: {
    backgroundColor: Colors.light.skyBlue,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginLeft: Spacing.md,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  benefitTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.lightBlue,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    gap: Spacing.xs,
    alignSelf: "flex-start",
    marginBottom: Spacing.md,
  },
  benefitText: {
    fontSize: 12,
    color: Colors.light.deepBlue,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    paddingTop: Spacing.md,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
  },
  separator: {
    height: Spacing.md,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: Spacing["4xl"],
  },
  emptyText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    marginTop: Spacing.md,
  },
});
