import React, { useState, useMemo } from "react";
import { StyleSheet, View, TextInput, Pressable, FlatList } from "react-native";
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
import { getAllCards } from "@/data/cards";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ExistingCards">;
type ExistingCardsRouteProp = RouteProp<RootStackParamList, "ExistingCards">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ALL_CARDS = [...getAllCards(), "Others"];

interface CardItemProps {
  cardName: string;
  isSelected: boolean;
  onToggle: () => void;
}

function CardItem({ cardName, isSelected, onToggle }: CardItemProps) {
  return (
    <Pressable
      style={[styles.cardItem, isSelected && styles.cardItemSelected]}
      onPress={onToggle}
    >
      <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
        {isSelected ? (
          <Feather name="check" size={14} color="#FFFFFF" />
        ) : null}
      </View>
      <ThemedText
        style={[styles.cardItemText, isSelected && styles.cardItemTextSelected]}
        numberOfLines={1}
      >
        {cardName}
      </ThemedText>
    </Pressable>
  );
}

export default function ExistingCardsScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ExistingCardsRouteProp>();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const scale = useSharedValue(1);

  const { age, monthlyIncome, employmentType, spendingCategory } = route.params;

  const filteredCards = useMemo(() => {
    if (!searchQuery.trim()) return ALL_CARDS;
    const query = searchQuery.toLowerCase();
    return ALL_CARDS.filter((card) => card.toLowerCase().includes(query));
  }, [searchQuery]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const toggleCard = (cardName: string) => {
    setSelectedCards((prev) =>
      prev.includes(cardName)
        ? prev.filter((c) => c !== cardName)
        : [...prev, cardName]
    );
  };

  const handleSeeMatches = () => {
    navigation.navigate("Result", {
      age,
      monthlyIncome,
      employmentType,
      spendingCategory,
      existingCards: selectedCards.filter((c) => c !== "Others"),
    });
  };

  const renderCardItem = ({ item }: { item: string }) => (
    <CardItem
      cardName={item}
      isSelected={selectedCards.includes(item)}
      onToggle={() => toggleCard(item)}
    />
  );

  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing["2xl"],
          },
        ]}
      >
        <View style={styles.headerSection}>
          <View style={styles.titleRow}>
            <Feather name="credit-card" size={24} color={Colors.light.deepBlue} />
            <ThemedText style={styles.sectionTitle}>
              Which Credit Cards do you own?
            </ThemedText>
          </View>
          <ThemedText style={styles.sectionSubtitle}>
            Select all the credit cards that you currently own. We will exclude these from recommendations.
          </ThemedText>
        </View>

        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color={Colors.light.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search cards..."
            placeholderTextColor={Colors.light.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 ? (
            <Pressable onPress={() => setSearchQuery("")}>
              <Feather name="x" size={20} color={Colors.light.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        {selectedCards.length > 0 ? (
          <View style={styles.selectedBadge}>
            <ThemedText style={styles.selectedBadgeText}>
              {selectedCards.length} card{selectedCards.length > 1 ? "s" : ""} selected
            </ThemedText>
            <Pressable onPress={() => setSelectedCards([])}>
              <ThemedText style={styles.clearText}>Clear all</ThemedText>
            </Pressable>
          </View>
        ) : null}

        <FlatList
          data={filteredCards}
          keyExtractor={(item) => item}
          renderItem={renderCardItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />

        <View
          style={[
            styles.bottomSection,
            { paddingBottom: insets.bottom + Spacing.lg },
          ]}
        >
          <AnimatedPressable
            onPress={handleSeeMatches}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[styles.ctaButton, animatedStyle]}
          >
            <ThemedText style={styles.ctaText}>See My Top Matches</ThemedText>
            <Feather name="arrow-right" size={20} color="#FFFFFF" />
          </AnimatedPressable>
          
          <Pressable onPress={handleSeeMatches} style={styles.skipButton}>
            <ThemedText style={styles.skipText}>
              Skip - I don't have any credit cards
            </ThemedText>
          </Pressable>
        </View>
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
  },
  headerSection: {
    marginBottom: Spacing.xl,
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
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: Spacing.inputHeight,
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
  },
  selectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.light.lightBlue,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  selectedBadgeText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.deepBlue,
  },
  clearText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.skyBlue,
  },
  listContent: {
    paddingBottom: Spacing.lg,
  },
  cardItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.sm,
    gap: Spacing.md,
  },
  cardItemSelected: {
    backgroundColor: Colors.light.lightBlue,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.light.border,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxSelected: {
    backgroundColor: Colors.light.skyBlue,
    borderColor: Colors.light.skyBlue,
  },
  cardItemText: {
    fontSize: 15,
    color: Colors.light.text,
    flex: 1,
  },
  cardItemTextSelected: {
    color: Colors.light.deepBlue,
    fontWeight: "500",
  },
  separator: {
    height: Spacing.sm,
  },
  bottomSection: {
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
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
  skipButton: {
    alignItems: "center",
    paddingVertical: Spacing.md,
    marginTop: Spacing.sm,
  },
  skipText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
});
