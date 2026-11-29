import { useState } from "react";
import TextInputField from "../../components/TextInputField";
import { globalStyles } from "../../globalStyles";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { Food } from "../../api";
import { AppText } from "../../components/AppText";
import Decimal from "decimal.js";
import { colors } from "../../theme";

export default function ExistingFoodEntry() {
  const { item } = useLocalSearchParams<{ item: string }>();
  const food: Food = JSON.parse(item);
  const [amount, setAmount] = useState<string>("");
  const [calories, setCalories] = useState<string>("");
  const insets = useSafeAreaInsets();

  const caloriesPerGram =
    food.weight && food.weight > 0
      ? new Decimal(food.calories).div(food.weight)
      : null;

  const handleAmountChange = (text: string) => {
    setAmount(text);

    if (!caloriesPerGram) {
      setCalories("");
      return;
    }

    try {
      const grams = new Decimal(text);
      if (grams.isNaN() || grams.isNegative()) {
        setCalories("");
        return;
      }
      setCalories(grams.mul(caloriesPerGram).toDecimalPlaces(0).toString());
    } catch {
      setCalories("");
    }
  };
  console.log(food);
  return (
    <View style={[globalStyles.defaultContainer, { paddingTop: insets.top }]}>
      <AppText style={styles.title}>{food.name}</AppText>
      <AppText style={styles.caption}>
        {caloriesPerGram
          ? `${caloriesPerGram.toDecimalPlaces(2).toString()} cal/g`
          : "No weight info"}
      </AppText>

      <View style={styles.card}>
        <TextInputField
          label="Amount of food"
          placeholder="100"
          unit="g"
          value={amount}
          keyboardType="decimal-pad"
          onChangeText={handleAmountChange}
        />
      </View>

      <View style={styles.card}>
        <AppText style={styles.caloriesLabel}>Total Calories</AppText>
        <AppText style={styles.caloriesValue}>{calories || 0} kcal</AppText>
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
});
