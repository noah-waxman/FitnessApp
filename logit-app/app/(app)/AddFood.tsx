import { StyleSheet, View } from "react-native";
import { AppText } from "../../components/AppText";
import { globalStyles } from "../../globalStyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../theme";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import TextInputField from "../../components/TextInputField";
import { useState } from "react";
import LongButton from "../../components/LongButton";
import { useAuthStore } from "../../stores/auth";
import { addFood } from "../../api";
import Decimal from "decimal.js";

// Keeps only digits and a single decimal point. Treats a comma as a dot.
const sanitizeDecimal = (text: string) => {
  let cleaned = text.replace(",", ".");
  cleaned = cleaned.replace(/[^0-9.]/g, "");
  const firstDot = cleaned.indexOf(".");
  if (firstDot !== -1) {
    cleaned =
      cleaned.slice(0, firstDot + 1) +
      cleaned.slice(firstDot + 1).replace(/\./g, "");
  }
  return cleaned;
};

// Builds an onChangeText handler that sanitizes before setting state.
const decimalHandler = (setter: (v: string) => void) => (text: string) =>
  setter(sanitizeDecimal(text));

// Converts the raw input string to a number ("" or "." becomes 0).
const toNumber = (value: string) => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
};

const toDecimal = (value: string) => {
  try {
    return new Decimal(value);
  } catch {
    return new Decimal(0);
  }
};

export default function AddFood() {
  const insets = useSafeAreaInsets();
  const [footerHeight, setFooterHeight] = useState(0);

  // Kept as strings so partial input like "2." survives while typing.
  const [name, setName] = useState<string>("");
  const [brand, setBrand] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [protein, setProtein] = useState<string>("");
  const [carbs, setCarbs] = useState<string>("");
  const [fat, setFat] = useState<string>("");
  const [calories, setCalories] = useState<string>("");
  const [rawWeight, setRawWeight] = useState<string>("");
  const [cookedWeight, setCookedWeight] = useState<string>("");

  const canSave = name.trim().length > 0 && toNumber(amount) > 0;

  const handleSave = async () => {
    if (!canSave) return;

    const { token, userId } = useAuthStore.getState();
    if (!token || userId == null) {
      // TODO: show "not signed in" error / redirect to login
      return;
    }

    const weight = toDecimal(amount);
    const caloriesTotal = toDecimal(calories);
    const caloriesPerGram = weight.gt(0)
      ? caloriesTotal.div(weight).toDecimalPlaces(4)
      : undefined;

    const result = await addFood(token, {
      name: name.trim(),
      brand: brand.trim() || undefined,
      weight: weight.toNumber(),
      calories: caloriesTotal.toNumber(),
      protein: toDecimal(protein).toNumber(),
      carbs: toDecimal(carbs).toNumber(),
      fat: toDecimal(fat).toNumber(),
      rawWeight: toDecimal(rawWeight).toNumber(),
      cookedWeight: toDecimal(cookedWeight).toNumber(),
      isQuickFood: false,
    });

    if (!result.success) {
      // TODO: show result.error to the user
      console.error(result.error);
      return;
    }

    // TODO: navigate back / clear the form
    console.log("Saved food:", result.food);
  };

  return (
    <View style={[globalStyles.defaultContainer, { paddingTop: insets.top }]}>
      <AppText style={styles.title}>Add Food</AppText>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 20 }}
        bottomOffset={20}
        extraKeyboardSpace={-footerHeight}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <TextInputField
            label="Name"
            placeholder="Greek Yogurt"
            value={name}
            onChangeText={setName}
          ></TextInputField>
          <TextInputField
            label="Brand"
            placeholder="Chobani"
            value={brand}
            onChangeText={setBrand}
          ></TextInputField>
        </View>
        <View style={styles.card}>
          <AppText style={styles.cardTitle}>Nutrition</AppText>
          <TextInputField
            label="Amount the label is based on"
            placeholder="100"
            value={amount}
            onChangeText={decimalHandler(setAmount)}
            keyboardType="decimal-pad"
            unit="g"
          ></TextInputField>
          <TextInputField
            label="Calories"
            placeholder="100"
            value={calories}
            onChangeText={decimalHandler(setCalories)}
            keyboardType="decimal-pad"
            unit="cal"
          ></TextInputField>
          <TextInputField
            label="Protein"
            placeholder="100"
            value={protein}
            onChangeText={decimalHandler(setProtein)}
            keyboardType="decimal-pad"
            unit="g"
          ></TextInputField>
          <TextInputField
            label="Carbs"
            placeholder="100"
            value={carbs}
            onChangeText={decimalHandler(setCarbs)}
            keyboardType="decimal-pad"
            unit="g"
          ></TextInputField>
          <TextInputField
            label="Fat"
            placeholder="100"
            value={fat}
            onChangeText={decimalHandler(setFat)}
            keyboardType="decimal-pad"
            unit="g"
          ></TextInputField>
        </View>
        <View style={styles.card}>
          <AppText style={styles.cardTitle}>
            Raw to Cooked Conversion (optional)
          </AppText>
          <AppText style={styles.caption}>
            Weigh your raw and cooked food and record it here
          </AppText>
          <TextInputField
            label="Raw weight"
            placeholder="100"
            value={rawWeight}
            onChangeText={decimalHandler(setRawWeight)}
            keyboardType="decimal-pad"
            unit="g"
          ></TextInputField>
          <TextInputField
            label="Cooked weight"
            placeholder="100"
            value={cookedWeight}
            onChangeText={decimalHandler(setCookedWeight)}
            keyboardType="decimal-pad"
            unit="g"
          ></TextInputField>
        </View>
      </KeyboardAwareScrollView>
      <View
        onLayout={(e) => setFooterHeight(e.nativeEvent.layout.height)}
        style={{
          paddingBottom: insets.bottom,
          paddingTop: 10,
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: colors.SurfaceNav,
          opacity: canSave ? 1 : 0.5,
        }}
      >
        <LongButton
          text="Save Food"
          color="#175DDC"
          textColor="#FFF"
          onPress={handleSave}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: colors.SurfaceNav,
    borderRadius: 10,
    padding: 15,
    marginBottom: 3,
    marginTop: 15,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 10,
  },
  caption: {
    color: colors.TextSecondary,
    marginBottom: 10,
  },
});
