const url = "http://localhost:8080";

type RegisterResult = { success: true } | { success: false; error: string };
type LoginResult =
  | { success: true; token: string; userId: number }
  | { success: false; error: string };

export type Food = {
  id: number;
  userId: number;
  name: string;
  brand?: string | null;
  weight?: number | null;
  calories: number;
  protein?: number | null;
  carbs?: number | null;
  fat?: number | null;
  rawWeight?: number;
  cookedWeight?: number;
  isQuickFood: boolean;
  createdAt: string;
};

type AddFoodInput = {
  name: string;
  calories: number;
  isQuickFood: boolean;
  brand?: string;
  weight?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  rawWeight?: number;
  cookedWeight?: number;
};

export type MealType = "BREAKFAST" | "LUNCH" | "DINNER" | "SNACK";

export const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER", "SNACK"];

export type FoodLogEntry = {
  id: number;
  userId: number;
  name: string;
  brand?: string | null;
  amount?: number | null;
  calories: number;
  protein?: number | null;
  carbs?: number | null;
  fat?: number | null;
  logDate: string; // "YYYY-MM-DD"
  mealType: MealType;
  createdAt: string;
};

type AddFoodLogEntryInput = {
  name: string;
  calories: number;
  logDate: string; // "YYYY-MM-DD"
  mealType: MealType;
  brand?: string;
  amount?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
};

type AddFoodLogEntryResult =
  | { success: true; entry: FoodLogEntry }
  | { success: false; error: string };

type GetFoodLogEntriesResult =
  | { success: true; entries: FoodLogEntry[] }
  | { success: false; error: string };

type AddFoodResult =
  | { success: true; food: Food }
  | { success: false; error: string };

type GetFoodsResult =
  | { success: true; foods: Food[] }
  | { success: false; error: string };

type SetDailyCaloriesResult =
  | { success: true; dailyCalories: number }
  | { success: false; error: string };

type GetDailyCaloriesResult =
  | { success: true; dailyCalories: number | null }
  | { success: false; error: string };

export const registerAccount = async (
  email: string,
  password: string,
  timezone: string,
): Promise<RegisterResult> => {
  try {
    const res = await fetch(`${url}/auth/register`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
        timezone: timezone,
      }),
    });

    if (!res.ok) {
      const message = await res.text();

      if (res.status === 409) {
        return { success: false, error: "Email already exists" };
      }

      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const loginAccount = async (
  email: string,
  password: string,
): Promise<LoginResult> => {
  try {
    const res = await fetch(`${url}/auth/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    if (!res.ok) {
      const message = await res.text();

      if (res.status === 401) {
        return { success: false, error: "Wrong email or password" };
      }

      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    const data = await res.json();
    return {
      success: true,
      token: data.accessToken,
      userId: data.user.id,
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const addFood = async (
  token: string,
  food: AddFoodInput,
): Promise<AddFoodResult> => {
  try {
    const res = await fetch(`${url}/api/foods`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(food),
    });

    if (!res.ok) {
      if (res.status === 400) {
        return { success: false, error: "Invalid food data" };
      }
      if (res.status === 401 || res.status === 403) {
        return { success: false, error: "You are not authorized" };
      }
      if (res.status === 404) {
        return { success: false, error: "User not found" };
      }

      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    const data: Food = await res.json();
    return { success: true, food: data };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const getFoods = async (token: string): Promise<GetFoodsResult> => {
  try {
    const res = await fetch(`${url}/api/foods`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return { success: false, error: "You are not authorized" };
      }

      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    const data: Food[] = await res.json();
    return { success: true, foods: data };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const setTargetDailyCalories = async (
  token: string,
  dailyCalories: number,
): Promise<SetDailyCaloriesResult> => {
  try {
    const res = await fetch(`${url}/api/users/daily-calories`, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ dailyCalories }),
    });

    if (!res.ok) {
      if (res.status === 400) {
        return { success: false, error: "Invalid calorie value" };
      }
      if (res.status === 401 || res.status === 403) {
        return { success: false, error: "You are not authorized" };
      }
      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    // Tolerate an empty body (e.g. 204 No Content)
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;

    return {
      success: true,
      dailyCalories: data?.targetDailyCalories ?? dailyCalories,
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const getTargetDailyCalories = async (
  token: string,
): Promise<GetDailyCaloriesResult> => {
  try {
    const res = await fetch(`${url}/api/users/daily-calories`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return { success: false, error: "You are not authorized" };
      }
      if (res.status === 404) {
        return { success: false, error: "User not found" };
      }
      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    const data = await res.json();
    return { success: true, dailyCalories: data.dailyCalories ?? null };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const addFoodLogEntry = async (
  token: string,
  entry: AddFoodLogEntryInput,
): Promise<AddFoodLogEntryResult> => {
  try {
    const res = await fetch(`${url}/api/food_log_entries`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(entry),
    });

    if (!res.ok) {
      if (res.status === 400) {
        return { success: false, error: "Invalid food log entry data" };
      }
      if (res.status === 401 || res.status === 403) {
        return { success: false, error: "You are not authorized" };
      }
      if (res.status === 404) {
        return { success: false, error: "User not found" };
      }
      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    const data: FoodLogEntry = await res.json();
    return { success: true, entry: data };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const getFoodLogEntriesByDate = async (
  token: string,
  date: string, // "YYYY-MM-DD"
): Promise<GetFoodLogEntriesResult> => {
  try {
    const res = await fetch(
      `${url}/api/food_log_entries?date=${encodeURIComponent(date)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!res.ok) {
      if (res.status === 400) {
        return { success: false, error: "Invalid date" };
      }
      if (res.status === 401 || res.status === 403) {
        return { success: false, error: "You are not authorized" };
      }
      if (res.status === 404) {
        return { success: false, error: "User not found" };
      }
      return {
        success: false,
        error: `Request failed with status ${res.status}`,
      };
    }

    const data: FoodLogEntry[] = await res.json();
    return { success: true, entries: data };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Could not reach the server" };
  }
};

export const toLocalDateString = (d: Date = new Date()): string => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
