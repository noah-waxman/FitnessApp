import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getFoods, type Food } from "../../api";
import { useAuthStore } from "../../stores/auth";
import { globalStyles } from "../../globalStyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "../../components/AppText";
import { colors } from "../../theme";
import { useRouter } from "expo-router";
import Decimal from "decimal.js";

const getCaloriesPerGram = (food: Food): string | null => {
  if (!food.weight || food.weight <= 0) return null;
  return new Decimal(food.calories)
    .div(food.weight)
    .toDecimalPlaces(2)
    .toString();
};

export default function ViewFoods() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const userId = useAuthStore((s) => s.userId);

  useEffect(() => {
    setFoods([]);
    setError(null);

    if (userId == null) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const fetchFoods = async () => {
      setLoading(true);
      const { token } = useAuthStore.getState();
      if (!token) {
        setError("You are not signed in");
        setLoading(false);
        return;
      }

      const result = await getFoods(token);
      if (cancelled) return;

      if (result.success) {
        setFoods(result.foods.filter((food) => !food.isQuickFood));
      } else {
        setError(result.error);
      }
      setLoading(false);
    };

    fetchFoods();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (loading) {
    return (
      <View
        style={[globalStyles.defaultContainer, { justifyContent: "center" }]}
      >
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View
      style={[
        globalStyles.defaultContainer,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <AppText style={styles.title}>Foods</AppText>
      <AppText style={styles.caption}>
        Your previously added foods will show here
      </AppText>
      <FlatList
        style={styles.foodList}
        data={foods}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const isLast = index === foods.length - 1;
          const calsPerGram = getCaloriesPerGram(item);

          return (
            <Pressable
              style={[styles.foodItem, !isLast && styles.foodDivider]}
              onPress={() =>
                router.push({
                  pathname: "/ExistingFoodEntry",
                  params: { item: JSON.stringify(item) },
                })
              }
            >
              <View style={styles.foodInfo}>
                <AppText style={styles.foodName} numberOfLines={1}>
                  {item.name}
                </AppText>
                <AppText style={styles.foodMeta}>
                  {item.weight ? `${item.weight} g` : "No weight"}
                  {calsPerGram ? ` · ${calsPerGram} cal/g` : ""}
                </AppText>
              </View>

              <View style={styles.foodCalories}>
                <AppText style={styles.caloriesValue}>{item.calories}</AppText>
                <AppText style={styles.caloriesLabel}>kcal</AppText>
              </View>
            </Pressable>
          );
        }}
      />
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
    marginBottom: 15,
  },
  foodList: {
    borderRadius: 10,
    backgroundColor: colors.SurfaceNav,
    overflow: "hidden",
    flexGrow: 0,
    paddingVertical: 10,
  },
  foodItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  foodInfo: {
    flex: 1,
    marginRight: 12,
  },
  foodName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  foodMeta: {
    color: colors.TextSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  foodCalories: {
    alignItems: "flex-end",
  },
  caloriesValue: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  caloriesLabel: {
    color: "#9ca3af",
    fontSize: 12,
  },
  foodDivider: {
    borderBottomWidth: 1,
    borderColor: colors.BorderSubtle,
  },
});
