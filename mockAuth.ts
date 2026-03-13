// Mock Authentication System
// This simulates Supabase Auth for demonstration purposes

export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

interface AuthResponse {
  user: User | null;
  error: string | null;
}

// Simulated user database in localStorage
const getUsersFromStorage = (): User[] => {
  const users = localStorage.getItem('careerei_users');
  return users ? JSON.parse(users) : [];
};

const saveUsersToStorage = (users: User[]) => {
  localStorage.setItem('careerei_users', JSON.stringify(users));
};

// Get current session
export const getCurrentSession = (): User | null => {
  const session = localStorage.getItem('careerei_session');
  return session ? JSON.parse(session) : null;
};

// Sign up
export const signUp = async (email: string, password: string, name: string): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const users = getUsersFromStorage();
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    return { user: null, error: 'Email already registered' };
  }

  // Validate password
  if (password.length < 6) {
    return { user: null, error: 'Password must be at least 6 characters' };
  }

  // Create new user
  const newUser: User = {
    id: `user_${Date.now()}`,
    email,
    name,
    created_at: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsersToStorage(users);

  // Auto login after signup
  localStorage.setItem('careerei_session', JSON.stringify(newUser));

  return { user: newUser, error: null };
};

// Sign in
export const signIn = async (email: string, password: string): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const users = getUsersFromStorage();
  const user = users.find(u => u.email === email);

  if (!user) {
    return { user: null, error: 'Invalid email or password' };
  }

  // For demo purposes, accept any password with correct email
  // In production, you would verify the password hash
  localStorage.setItem('careerei_session', JSON.stringify(user));

  return { user, error: null };
};

// Sign out
export const signOut = async (): Promise<void> => {
  localStorage.removeItem('careerei_session');
};

// Password recovery (mock)
export const resetPassword = async (email: string): Promise<{ success: boolean; error: string | null }> => {
  await new Promise(resolve => setTimeout(resolve, 800));

  const users = getUsersFromStorage();
  const user = users.find(u => u.email === email);

  if (!user) {
    return { success: false, error: 'Email not found' };
  }

  // In production, send recovery email
  console.log(`Password reset link sent to ${email}`);
  return { success: true, error: null };
};
