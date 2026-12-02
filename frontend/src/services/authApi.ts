const API_BASE_URL = 'http://127.0.0.1:8000';

export interface AuthUser {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
  username?: string | null;
  bio?: string;
  avatar?: string | null;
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

export interface UpdateProfileData {
  full_name: string;
  username: string;
  bio: string;
}

interface ApiError {
  detail?: string | { msg?: string }[];
}

export class AuthenticationError extends Error {
  constructor(message = 'Your session has expired. Please log in again.') {
    super(message);
    this.name = 'AuthenticationError';
  }
}

async function apiFetch(
  url: string,
  options?: RequestInit
): Promise<Response> {
  try {
    return await fetch(url, options);
  } catch {
    throw new Error(
      'Cannot connect to Dejo server. Please make sure the backend is running.'
    );
  }
}

async function getErrorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as ApiError;

    if (typeof data.detail === 'string') {
      return data.detail;
    }

    if (Array.isArray(data.detail)) {
      return data.detail
        .map((item) => item.msg ?? 'Invalid input')
        .join(', ');
    }
  } catch {
    // Use default message.
  }

  return `Request failed (${response.status}). Please try again.`;
}

async function handleResponse(
  response: Response
): Promise<AuthResponse> {
  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return (await response.json()) as AuthResponse;
}

export async function registerUser(
  userData: RegisterData
): Promise<AuthResponse> {
  const response = await apiFetch(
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
  const response = await apiFetch(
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
  const response = await apiFetch(
    `${API_BASE_URL}/api/auth/me`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (response.status === 401) {
    throw new AuthenticationError();
  }

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return (await response.json()) as AuthUser;
}

export async function updateProfile(
  token: string,
  data: UpdateProfileData
): Promise<AuthUser> {
  const response = await apiFetch(
    `${API_BASE_URL}/api/auth/profile`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  );

  if (response.status === 401) {
    throw new AuthenticationError();
  }

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return (await response.json()) as AuthUser;
}

export async function uploadProfileAvatar(
  token: string,
  file: File
): Promise<AuthUser> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await apiFetch(
    `${API_BASE_URL}/api/auth/profile/avatar`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  if (response.status === 401) {
    throw new AuthenticationError();
  }

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return (await response.json()) as AuthUser;
}

export function getAvatarUrl(user: AuthUser): string | null {
  if (!user.avatar) {
    return null;
  }

  return `${API_BASE_URL}/api/auth/avatar/${user.id}?v=${encodeURIComponent(user.avatar)}`;
}