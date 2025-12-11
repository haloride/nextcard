import React, { useState } from "react";
import { StyleSheet, View, TextInput, Pressable, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import DateTimePicker from "@react-native-community/datetimepicker";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Eligibility">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function EligibilityScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [employmentType, setEmploymentType] = useState<"salaried" | "self-employed">("salaried");
  
  const scale = useSharedValue(1);

  const calculateAge = (date: Date): number => {
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const monthDiff = today.getMonth() - date.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
      age--;
    }
    return age;
  };

  const age = birthDate ? calculateAge(birthDate) : 0;
  const income = parseInt(monthlyIncome.replace(/,/g, ""), 10) || 0;
  const isValid = birthDate && age >= 18 && age <= 75 && income >= 10000;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (isValid) {
      scale.value = withSpring(0.98);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handleNext = () => {
    if (isValid) {
      navigation.navigate("Spending", {
        age,
        monthlyIncome: income,
        employmentType,
      });
    }
  };

  const formatIncomeDisplay = (value: string): string => {
    const numericValue = value.replace(/[^0-9]/g, "");
    if (!numericValue) return "";
    return parseInt(numericValue, 10).toLocaleString("en-IN");
  };

  const handleIncomeChange = (text: string) => {
    const numericValue = text.replace(/[^0-9]/g, "");
    setMonthlyIncome(numericValue);
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setBirthDate(selectedDate);
    }
  };

  const formatDateDisplay = (date: Date): string => {
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAwareScrollViewCompat
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + Spacing["2xl"],
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
      >
        <View style={styles.headerSection}>
          <View style={styles.titleRow}>
            <Feather name="target" size={24} color={Colors.light.deepBlue} />
            <ThemedText style={styles.sectionTitle}>
              First, Tell Us About You
            </ThemedText>
          </View>
          <ThemedText style={styles.sectionSubtitle}>
            We need these details to find cards you can apply for.
          </ThemedText>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Date of Birth</ThemedText>
            <Pressable
              style={styles.datePickerButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Feather name="calendar" size={20} color={Colors.light.textSecondary} />
              <ThemedText
                style={[
                  styles.dateText,
                  !birthDate && styles.placeholderText,
                ]}
              >
                {birthDate ? formatDateDisplay(birthDate) : "Select your birth date"}
              </ThemedText>
            </Pressable>
            {birthDate && (
              <ThemedText style={styles.ageDisplay}>
                You are {age} years old
              </ThemedText>
            )}
            {(showDatePicker || Platform.OS === "ios") && (
              <View style={Platform.OS === "ios" ? styles.iosDatePicker : undefined}>
                {Platform.OS === "ios" || showDatePicker ? (
                  <DateTimePicker
                    value={birthDate || new Date(1990, 0, 1)}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    onChange={handleDateChange}
                    maximumDate={new Date()}
                    minimumDate={new Date(1940, 0, 1)}
                  />
                ) : null}
              </View>
            )}
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Monthly Income</ThemedText>
            <View style={styles.incomeInputContainer}>
              <ThemedText style={styles.currencySymbol}>₹</ThemedText>
              <TextInput
                style={styles.incomeInput}
                placeholder="Required for eligibility"
                placeholderTextColor={Colors.light.textSecondary}
                keyboardType="numeric"
                value={formatIncomeDisplay(monthlyIncome)}
                onChangeText={handleIncomeChange}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Employment Type</ThemedText>
            <View style={styles.chipContainer}>
              <Pressable
                style={[
                  styles.chip,
                  employmentType === "salaried" && styles.chipSelected,
                ]}
                onPress={() => setEmploymentType("salaried")}
              >
                <Feather
                  name="briefcase"
                  size={18}
                  color={employmentType === "salaried" ? "#FFFFFF" : Colors.light.text}
                />
                <ThemedText
                  style={[
                    styles.chipText,
                    employmentType === "salaried" && styles.chipTextSelected,
                  ]}
                >
                  Salaried
                </ThemedText>
              </Pressable>
              <Pressable
                style={[
                  styles.chip,
                  employmentType === "self-employed" && styles.chipSelected,
                ]}
                onPress={() => setEmploymentType("self-employed")}
              >
                <Feather
                  name="user"
                  size={18}
                  color={employmentType === "self-employed" ? "#FFFFFF" : Colors.light.text}
                />
                <ThemedText
                  style={[
                    styles.chipText,
                    employmentType === "self-employed" && styles.chipTextSelected,
                  ]}
                >
                  Self-employed
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>

        <AnimatedPressable
          onPress={handleNext}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[
            styles.ctaButton,
            !isValid && styles.ctaButtonDisabled,
            animatedStyle,
          ]}
          disabled={!isValid}
        >
          <ThemedText style={styles.ctaText}>Next</ThemedText>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </AnimatedPressable>
      </KeyboardAwareScrollViewCompat>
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
    marginBottom: Spacing["3xl"],
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: Colors.light.deepBlue,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  form: {
    flex: 1,
    gap: Spacing["2xl"],
  },
  inputGroup: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.light.text,
  },
  datePickerButton: {
    flexDirection: "row",
    alignItems: "center",
    height: Spacing.inputHeight,
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: Spacing.md,
  },
  dateText: {
    fontSize: 16,
    color: Colors.light.text,
  },
  placeholderText: {
    color: Colors.light.textSecondary,
  },
  ageDisplay: {
    fontSize: 14,
    color: Colors.light.skyBlue,
    fontWeight: "500",
  },
  iosDatePicker: {
    marginTop: Spacing.sm,
  },
  incomeInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: Spacing.inputHeight,
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginRight: Spacing.sm,
  },
  incomeInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
  },
  chipContainer: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  chip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.light.backgroundSecondary,
    gap: Spacing.sm,
  },
  chipSelected: {
    backgroundColor: Colors.light.skyBlue,
  },
  chipText: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.light.text,
  },
  chipTextSelected: {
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
    marginTop: Spacing["2xl"],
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
