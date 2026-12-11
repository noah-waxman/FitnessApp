import * as SecureStore from "expo-secure-store";

async function save(key: string, value: unknown) {
  await SecureStore.setItemAsync(key, JSON.stringify(value));
}

async function getValueFor(key: string): Promise<unknown> {
  let result = await SecureStore.getItemAsync(key);
  if (result === null) {
    return null;
  }
  return JSON.parse(result);
}

async function deleteKey(key: string) {
  await SecureStore.deleteItemAsync(key);
}

export async function getAccessToken(): Promise<string | null> {
  const token = await getValueFor("token");
  if (typeof token === "string") {
    return token;
  }
  return null;
}

export async function saveAccessToken(token: string) {
  await save("token", token);
}

export async function deleteAccessToken() {
  await deleteKey("token");
}

export async function saveRefreshToken(token: string) {
  await save("refreshToken", token);
}

export async function deleteRefreshToken() {
  await deleteKey("refreshToken");
}

export async function getRefreshToken(): Promise<string | null> {
  const token = await getValueFor("refreshToken");
  if (typeof token === "string") {
    return token;
  }
  return null;
}
