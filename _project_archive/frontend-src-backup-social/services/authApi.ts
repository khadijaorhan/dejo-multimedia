const API_BASE_URL = 'http://127.0.0.1:8000';

export interface AuthUser {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: AuthUser;
}

interface RegisterData {
  full_name: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface ApiError {
  detail?: string | { msg?: string }[];
}

async function handleResponse(
  response: Response
): Promise<AuthResponse> {
  const data = (await response.json()) as AuthResponse & ApiError;

  if (!response.ok) {
    let message = 'Something went wrong. Please try again.';

    if (typeof data.detail === 'string') {
      message = data.detail;
    } else if (Array.isArray(data.detail)) {
      message = data.detail
        .map((item) => item.msg ?? 'Invalid input')
        .join(', ');
    }

    throw new Error(message);
  }

  return data;
}

export async function registerUser(
  userData: RegisterData
): Promise<AuthResponse> {
  const response = await fetch(
    `${API_BASE_URL}/api/auth/register`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    }
  );

  return handleResponse(response);
}

export async function loginUser(
  userData: LoginData
): Promise<AuthResponse> {
  const response = await fetch(
    `${API_BASE_URL}/api/auth/login`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    }
  );

  return handleResponse(response);
}

export async function fetchCurrentUser(
  token: string
): Promise<AuthUser> {
  const response = await fetch(
    `${API_BASE_URL}/api/auth/me`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Your session has expired.');
  }

  return (await response.json()) as AuthUser;
}