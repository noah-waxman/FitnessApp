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
};

type AddFoodResult =
  | { success: true; food: Food }
  | { success: false; error: string };

type GetFoodsResult =
  | { success: true; foods: Food[] }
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
