import { useMemo, useState } from "react";
import TextInputField from "../../components/TextInputField";
import { globalStyles } from "../../globalStyles";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { Food, MEAL_TYPES, MealType } from "../../api";
import { AppText } from "../../components/AppText";
import Decimal from "decimal.js";
import { colors } from "../../theme";
import Switch from "../../components/Switch";
import LongButton from "../../components/LongButton";
import { useRouter } from "expo-router";
import { addFoodLogEntry, toLocalDateString } from "../../api";
import { useAuthStore } from "../../stores/auth";

const defaultMealType = (): MealType => {
  const h = new Date().getHours();
  if (h < 11) return "BREAKFAST";
  if (h < 16) return "LUNCH";
  if (h < 21) return "DINNER";
  return "SNACK";
};

const mealLabel = (m: MealType) => m.charAt(0) + m.slice(1).toLowerCase();

export default function ExistingFoodEntry() {
  const { item } = useLocalSearchParams<{ item: string }>();
  const food: Food = useMemo(() => JSON.parse(item), [item]);
  const [amount, setAmount] = useState<string>("");
  const [isCooked, setIsCooked] = useState(false);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [mealType, setMealType] = useState<MealType>(defaultMealType);

  const handleSubmit = async () => {
    const { token } = useAuthStore.getState();
    if (!token || !amount || !calories || submitting) return;

    setSubmitting(true);
    const result = await addFoodLogEntry(token, {
      name: food.name,
      brand: food.brand ?? undefined,
      amount: Number(amount),
      calories: Number(calories),
      protein: protein ? Number(protein) : undefined,
      carbs: carbs ? Number(carbs) : undefined,
      fat: fat ? Number(fat) : undefined,
      logDate: toLocalDateString(),
      mealType,
    });
    setSubmitting(false);

    if (result.success) {
      router.dismissTo("/");
    } else {
      // swap for your preferred error UI
      console.error("Could not log food");
    }
  };

  const hasCookedNutrition =
    food.cookedWeight != null &&
    food.cookedWeight > 0 &&
    food.rawWeight != null &&
    food.rawWeight > 0;

  // Per-gram value as entered (raw), scaled to cooked weight if the switch is on
  const perGram = (value?: number | null) => {
    if (value == null || !food.weight || food.weight <= 0) return null;
    const raw = new Decimal(value).div(food.weight);
    return isCooked && hasCookedNutrition
      ? raw.mul(food.rawWeight!).div(food.cookedWeight!)
      : raw;
  };

  const totalFor = (pg: Decimal | null, places = 0) => {
    if (!pg || !amount) return "";
    try {
      const grams = new Decimal(amount);
      if (grams.isNaN() || grams.isNegative()) return "";
      return grams.mul(pg).toDecimalPlaces(places).toString();
    } catch {
      return "";
    }
  };

  const caloriesPerGram = perGram(food.calories);
  const proteinPerGram = perGram(food.protein);
  const carbsPerGram = perGram(food.carbs);
  const fatPerGram = perGram(food.fat);

  // Calories per gram as entered (raw)
  const rawCaloriesPerGram =
    food.weight && food.weight > 0
      ? new Decimal(food.calories).div(food.weight)
      : null;

  const calories = totalFor(caloriesPerGram);
  const protein = totalFor(proteinPerGram, 1);
  const carbs = totalFor(carbsPerGram, 1);
  const fat = totalFor(fatPerGram, 1);

  return (
    <View
      style={[
        globalStyles.defaultContainer,
        styles.container,
        { paddingTop: insets.top },
      ]}
    >
      <View style={styles.body}>
        <AppText style={styles.title}>{food.name}</AppText>
        <AppText style={styles.caption}>
          {caloriesPerGram
            ? `${caloriesPerGram.toDecimalPlaces(2).toString()} cal/g`
            : "No weight info"}
        </AppText>
        {hasCookedNutrition && (
          <View style={[styles.card, styles.switchRow]}>
            <View style={styles.switchLabelContainer}>
              <AppText style={styles.switchLabel}>Cooked weight</AppText>
              <AppText style={styles.switchHint}>
                {isCooked ? "Using cooked nutrition" : "Using raw nutrition"}
              </AppText>
            </View>
            <Switch
              value={isCooked}
              onValueChange={setIsCooked}
              accessibilityLabel="Use cooked nutrition values"
            />
          </View>
        )}

        <View style={styles.mealRow}>
          {MEAL_TYPES.map((m) => {
            const selected = m === mealType;
            return (
              <Pressable
                key={m}
                onPress={() => setMealType(m)}
                style={[styles.mealPill, selected && styles.mealPillSelected]}
                accessibilityRole="button"
                accessibilityState={{ selected }}
              >
                <AppText
                  numberOfLines={1}
                  style={[styles.mealText, selected && styles.mealTextSelected]}
                >
                  {mealLabel(m)}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.card}>
          <TextInputField
            label="Amount of food"
            placeholder="100"
            unit="g"
            value={amount}
            keyboardType="decimal-pad"
            onChangeText={setAmount}
          />
        </View>

        <View style={styles.card}>
          <AppText style={styles.caloriesLabel}>Total Calories</AppText>
          <AppText style={styles.caloriesValue}>{calories || 0} kcal</AppText>
        </View>
        <View style={styles.card}>
          <AppText style={styles.caloriesLabel}>Protein / Carbs / Fat</AppText>
          <AppText style={styles.caloriesValue}>
            {protein || 0}g / {carbs || 0}g / {fat || 0}g
          </AppText>
        </View>

        <LongButton
          style={styles.logFoodBtn}
          text="Add Food to Log"
          color="#175DDC"
          textColor="#FFF"
          onPress={handleSubmit}
        ></LongButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
  },
  caption: {
    color: colors.TextSecondary,
    marginBottom: 5,
  },
  card: {
    backgroundColor: colors.SurfaceNav,
    borderRadius: 10,
    padding: 15,
    marginTop: 15,
  },
  caloriesLabel: {
    color: colors.TextSecondary,
    fontSize: 13,
  },
  caloriesValue: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginTop: 2,
  },
  container: {
    flex: 1,
    flexDirection: "column",
  },
  body: {
    width: "100%",
  },
  switch: {
    alignSelf: "flex-start",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLabelContainer: {
    flex: 1,
    marginRight: 12,
  },
  switchLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  switchHint: {
    color: colors.TextSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  logFoodBtn: {
    marginTop: 20,
  },
  mealRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 15,
  },
  mealPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: colors.SurfaceNav,
  },
  mealPillSelected: {
    backgroundColor: "#175DDC",
  },
  mealText: {
    color: colors.TextSecondary,
    fontSize: 13,
    fontWeight: "600",
  },
  mealTextSelected: {
    color: "#fff",
  },
});
