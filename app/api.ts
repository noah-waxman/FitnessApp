import {
  getAccessToken,
  getRefreshToken,
  saveAccessToken,
  saveRefreshToken,
} from "./SecureStore";

const apiUrl = "http://localhost:8080";

export class AuthRejectedError extends Error {}

async function fetchTyped<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    console.log(body);
    console.log(res);
    throw new Error(body?.message ?? `HTTP error: Status: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchAuth<T>(url: string, method: string): Promise<T> {
  const doRequest = async () => {
    const accessToken = await getAccessToken();
    const res = await fetch(`${apiUrl}${url}`, {
      method: method,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });
    return res;
  };

  let res = await doRequest();

  if (res.status === 401) {
    const refreshed = await refreshAccessToken();
    if (!refreshed) throw new AuthRejectedError();
    res = await doRequest();
    if (res.status === 401) throw new AuthRejectedError();
  }

  if (!res.ok) {
    throw new Error(`Protected request failed: ${res.status}`);
  }

  return (await res.json()) as T;
}

export interface RegisterUserPayload {
  email: string;
  password: string;
}

export interface RegisterUserResponse {
  user: {
    id: number;
    email: string;
  };
}

export interface RegisterUserResult {
  id: number;
  email: string;
}

export async function registerUser(
  payload: RegisterUserPayload,
): Promise<RegisterUserResult> {
  const newUser = await fetchTyped<RegisterUserResponse>(
    `${apiUrl}/auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  return {
    id: newUser.user.id,
    email: newUser.user.email,
  };
}

export interface LoginUserPayload {
  email: string;
  password: string;
}
interface LoginUserResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: { id: number; email: string };
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  userId: number;
  email: string;
}

export async function loginUser(
  payload: LoginUserPayload,
): Promise<LoginResult> {
  const user = await fetchTyped<LoginUserResponse>(`${apiUrl}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  console.log(user);

  return {
    accessToken: user.accessToken,
    refreshToken: user.refreshToken,
    expiresAt: Date.now() + user.expiresIn * 1000,
    userId: user.user.id,
    email: user.user.email,
  };
}

export interface RefreshAccessTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshAccessTokenResult {
  accessToken: string;
}

export async function refreshAccessToken(): Promise<RefreshAccessTokenResult | null> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return null;

  const res = await fetch(`${apiUrl}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken }),
  });

  if (res.status === 401 || res.status === 403) {
    throw new AuthRejectedError();
  }

  if (!res.ok) throw new Error(`Refresh failed: ${res.status}`);

  const data: RefreshAccessTokenResponse = await res.json();
  await saveAccessToken(data.accessToken);
  if (data.refreshToken) await saveRefreshToken(data.refreshToken);
  return { accessToken: data.accessToken };
}

export interface MeResult {
  id: number;
  email: string;
}

export async function me(): Promise<MeResult> {
  return fetchAuth<MeResult>("/auth/me", "POST");
}
