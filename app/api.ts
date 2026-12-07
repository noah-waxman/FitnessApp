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
  id: number;
  email: string;
}

export async function registerUser(payload: RegisterUserPayload) {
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

  return newUser;
}
