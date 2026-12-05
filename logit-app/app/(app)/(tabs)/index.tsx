import { useCallback, useState } from "react";
import { View, StyleSheet, ScrollView, Button } from "react-native";
import { globalStyles } from "../../../globalStyles";
import { useAuthStore } from "../../../stores/auth";
import LongButton from "../../../components/LongButton";
import { colors } from "../../../theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "../../../components/AppText";
import { useRouter, useFocusEffect } from "expo-router";
import {
  FoodLogEntry,
  MealType,
  getFoodLogEntriesByDate,
  toLocalDateString,
} from "../../../api"; // <-- adjust path

const MEALS: { label: string; type: MealType }[] = [
  { label: "Breakfast", type: "BREAKFAST" },
  { label: "Lunch", type: "LUNCH" },
  { label: "Dinner", type: "DINNER" },
  { label: "Snacks", type: "SNACK" },
];

export default function Home() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const signOut = useAuthStore((s) => s.signOut);
  const token = useAuthStore((s) => s.token);
  const [entries, setEntries] = useState<FoodLogEntry[]>([]);

  // Refetch every time the screen gains focus (e.g. after adding food)
  useFocusEffect(
    useCallback(() => {
      if (!token) return;
      getFoodLogEntriesByDate(token, toLocalDateString()).then((res) => {
        if (res.success) setEntries(res.entries);
      });
    }, [token]),
  );

  return (
    <View style={[globalStyles.defaultContainer]}>
      <ScrollView style={[styles.scrollContent, { paddingTop: insets.top }]}>
        <View style={styles.food}>
          <View style={styles.titleContent}>
            <AppText style={styles.title}>Meals</AppText>
          </View>

          {MEALS.map((meal, index) => {
            const mealEntries = entries.filter((e) => e.mealType === meal.type);
            return (
              <View
                key={meal.type}
                style={[
                  styles.mealSection,
                  index < MEALS.length - 1 && styles.mealDivider,
                ]}
              >
                <AppText style={styles.mealTitle}>{meal.label}</AppText>
                {mealEntries.length === 0 ? (
                  <AppText style={styles.emptyText}>No food added yet</AppText>
                ) : (
                  mealEntries.map((e) => (
                    <View key={e.id} style={styles.entryRow}>
                      <AppText style={styles.entryName}>{e.name}</AppText>
                      <AppText style={styles.entryCalories}>
                        {e.calories} kcal
                      </AppText>
                    </View>
                  ))
                )}
              </View>
            );
          })}
        </View>
        {/* rest of your scrollable content */}
      </ScrollView>
      <View>
        <LongButton
          text="Add Food"
          color="#175DDC"
          textColor="#fff"
          onPress={() => router.push("/CreateOrSelectFood")}
        ></LongButton>
      </View>
      <Button title="Sign out" onPress={signOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flex: 1,
  },
  food: {
    borderRadius: 10,
    backgroundColor: colors.SurfaceNav,
    overflow: "hidden",
  },
  titleContent: {
    backgroundColor: colors.SurfaceInput,
    borderBottomWidth: 1,
    borderColor: colors.BorderSubtle,
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    paddingVertical: 10,
    paddingLeft: 15,
  },
  mealSection: {
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  mealDivider: {
    borderBottomWidth: 1,
    borderColor: colors.BorderSubtle,
  },
  mealTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  emptyText: {
    color: "#888",
    fontSize: 13,
    marginTop: 4,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  entryName: {
    color: "#fff",
    fontSize: 14,
  },
  entryCalories: {
    color: "#888",
    fontSize: 14,
  },
});
