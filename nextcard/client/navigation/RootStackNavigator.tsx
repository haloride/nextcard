import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import WelcomeScreen from "@/screens/WelcomeScreen";
import EligibilityScreen from "@/screens/EligibilityScreen";
import SpendingScreen from "@/screens/SpendingScreen";
import ExistingCardsScreen from "@/screens/ExistingCardsScreen";
import ResultScreen from "@/screens/ResultScreen";
import AllCardsScreen from "@/screens/AllCardsScreen";

export type RootStackParamList = {
  Welcome: undefined;
  Eligibility: undefined;
  Spending: {
    age: number;
    monthlyIncome: number;
    employmentType: 'salaried' | 'self-employed';
  };
  ExistingCards: {
    age: number;
    monthlyIncome: number;
    employmentType: 'salaried' | 'self-employed';
    spendingCategory: string;
  };
  Result: {
    age: number;
    monthlyIncome: number;
    employmentType: 'salaried' | 'self-employed';
    spendingCategory: string;
    existingCards: string[];
  };
  AllCards: {
    age: number;
    monthlyIncome: number;
    employmentType: 'salaried' | 'self-employed';
    spendingCategory: string;
    existingCards: string[];
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Eligibility"
        component={EligibilityScreen}
        options={{ headerTitle: "Eligibility Check" }}
      />
      <Stack.Screen
        name="Spending"
        component={SpendingScreen}
        options={{ headerTitle: "Spending Habits" }}
      />
      <Stack.Screen
        name="ExistingCards"
        component={ExistingCardsScreen}
        options={{ headerTitle: "Your Cards" }}
      />
      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={{ 
          headerTitle: "Your Match",
          headerBackVisible: false,
        }}
      />
      <Stack.Screen
        name="AllCards"
        component={AllCardsScreen}
        options={{ headerTitle: "All Recommendations" }}
      />
    </Stack.Navigator>
  );
}
