import { View, StyleSheet } from "react-native";
import { AppText } from "../../../components/AppText";
import { globalStyles } from "../../../globalStyles";
import { colors } from "../../../theme";
import LongButton from "../../../components/LongButton";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import TextInputField from "../../../components/TextInputField";
import { stringToInt } from "../../../utils";
import { getTargetDailyCalories, setTargetDailyCalories } from "../../../api";
import { useAuthStore } from "../../../stores/auth";

export default function Profile() {
  const insets = useSafeAreaInsets();
  const [dailyCalories, setDailyCalories] = useState<string>("");
  const [currentTarget, setCurrentTarget] = useState<number | null>(null);

  useEffect(() => {
    const { token } = useAuthStore.getState();
    if (!token) return;

    getTargetDailyCalories(token).then((res) => {
      if (res.success) {
        setCurrentTarget(res.dailyCalories); // number | null
      } else {
        console.error(res.error);
        // TODO: show error
      }
    });
  }, []);

  const saveDailyCalories = async () => {
    const { token, userId } = useAuthStore.getState();
    const parsedCalories: number | null = stringToInt(dailyCalories);

    if (!token || userId == null) {
      // TODO: show "not signed in" error / redirect to login
      return;
    }
    if (parsedCalories === null) {
      // TODO: show "enter a valid number" error
      return;
    }
    const res = await setTargetDailyCalories(token, parsedCalories);
    if (!res.success) {
      // TODO: show res.error
      return;
    }
    setCurrentTarget(res.dailyCalories);
    setDailyCalories("");
  };

  return (
    <View style={[globalStyles.defaultContainer, { paddingTop: insets.top }]}>
      <View style={styles.card}>
        <View style={styles.titleContent}>
          <AppText style={styles.title}>Daily Calories</AppText>
        </View>

        <View style={[styles.row, styles.rowDivider]}>
          <AppText style={styles.label}>Current target</AppText>
          <AppText
            style={currentTarget !== null ? styles.value : styles.emptyText}
          >
            {currentTarget !== null
              ? `${currentTarget.toLocaleString()} kcal`
              : "Not set"}
          </AppText>
        </View>

        <View style={styles.inputSection}>
          <TextInputField
            label="Update target"
            placeholder="1500"
            value={dailyCalories}
            onChangeText={setDailyCalories}
            keyboardType="number-pad"
            unit="kcal"
          />
        </View>
      </View>

      <LongButton
        text="Set Daily Calories"
        color="#175DDC"
        textColor="#FFF"
        onPress={saveDailyCalories}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    backgroundColor: colors.SurfaceNav,
    overflow: "hidden",
    marginBottom: 16,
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderColor: colors.BorderSubtle,
  },
  label: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  value: {
    color: "#fff",
    fontSize: 16,
  },
  emptyText: {
    color: "#888",
    fontSize: 13,
  },
  inputSection: {
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
});
