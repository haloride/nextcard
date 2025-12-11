import React, { useState } from "react";
import { StyleSheet, View, Pressable, ScrollView } from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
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
import { SPENDING_CATEGORIES, CATEGORY_ICONS } from "@/data/cards";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Spending">;
type SpendingRouteProp = RouteProp<RootStackParamList, "Spending">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CategoryTileProps {
  category: string;
  icon: string;
  isSelected: boolean;
  onPress: () => void;
}

function CategoryTile({ category, icon, isSelected, onPress }: CategoryTileProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.categoryTile,
        isSelected && styles.categoryTileSelected,
        animatedStyle,
      ]}
    >
      <Feather
        name={icon as any}
        size={24}
        color={isSelected ? "#FFFFFF" : Colors.light.deepBlue}
      />
      <ThemedText
        style={[
          styles.categoryText,
          isSelected && styles.categoryTextSelected,
        ]}
        numberOfLines={2}
      >
        {category}
      </ThemedText>
    </AnimatedPressable>
  );
}

export default function SpendingScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<SpendingRouteProp>();
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const scale = useSharedValue(1);

  const { age, monthlyIncome, employmentType } = route.params;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (selectedCategory) {
      scale.value = withSpring(0.98);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handleContinue = () => {
    if (selectedCategory) {
      navigation.navigate("ExistingCards", {
        age,
        monthlyIncome,
        employmentType,
        spendingCategory: selectedCategory,
      });
    }
  };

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
            <Feather name="shopping-bag" size={24} color={Colors.light.deepBlue} />
            <ThemedText style={styles.sectionTitle}>
              Where Do You Spend Most?
            </ThemedText>
          </View>
          <ThemedText style={styles.sectionSubtitle}>
            Select one category that accounts for the majority of your monthly spending.
          </ThemedText>
        </View>

        <View style={styles.categoriesGrid}>
          {SPENDING_CATEGORIES.map((category) => (
            <CategoryTile
              key={category}
              category={category}
              icon={CATEGORY_ICONS[category] || "tag"}
              isSelected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </View>

        <AnimatedPressable
          onPress={handleContinue}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[
            styles.ctaButton,
            !selectedCategory && styles.ctaButtonDisabled,
            animatedStyle,
          ]}
          disabled={!selectedCategory}
        >
          <ThemedText style={styles.ctaText}>Continue</ThemedText>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </AnimatedPressable>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  scrollContent: {
    paddingHorizontal: Spacing["2xl"],
    flexGrow: 1,
  },
  headerSection: {
    marginBottom: Spacing["2xl"],
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.light.deepBlue,
    flex: 1,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginBottom: Spacing["2xl"],
  },
  categoryTile: {
    width: "30%",
    aspectRatio: 1,
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.sm,
  },
  categoryTileSelected: {
    backgroundColor: Colors.light.skyBlue,
    borderColor: Colors.light.deepBlue,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.light.text,
    textAlign: "center",
    marginTop: Spacing.xs,
  },
  categoryTextSelected: {
    color: "#FFFFFF",
  },
  ctaButton: {
    backgroundColor: Colors.light.skyBlue,
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    marginTop: "auto",
  },
  ctaButtonDisabled: {
    opacity: 0.5,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
