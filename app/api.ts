const apiUrl = "http://localhost:8080";

async function fetchTyped<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    console.log(res);
    if (res.status === 409) {
      throw new Error("That email is already registered.");
    } else if (res.status === 400) {
      throw new Error("Email must be well formed.");
    }
    throw new Error(`HTTP error: Status: ${res.status}`);
  }
  return res.json() as Promise<T>;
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
  tokenType: string;
  expiresIn: number;
  user: { id: number; email: string };
}

export interface LoginResult {
  accessToken: string;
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

  return {
    accessToken: user.accessToken,
    expiresAt: Date.now() + user.expiresIn * 1000,
    userId: user.user.id,
    email: user.user.email,
  };
}
