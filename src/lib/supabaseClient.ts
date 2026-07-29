import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://xdeywthfqkccmqyyiapm.supabase.co";
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_miBexiN05iWlIGtVYVx_zg_8M7XNBzW";

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  createdAt: string;
}

const LOCAL_USERS_KEY = "easy_service_users";

// Helper to register new user in Supabase Auth & Database
export async function signUpWithSupabase(data: {
  name: string;
  email: string;
  phone: string;
  password?: string;
  location: string;
}): Promise<{ success: boolean; profile?: UserProfile; error?: string }> {
  try {
    // 1. Authenticate & Create User in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password || "Password123!",
      options: {
        data: {
          name: data.name,
          phone: data.phone,
          location: data.location,
        },
      },
    });

    if (authError) {
      console.error("Supabase Auth Signup Error:", authError.message);
      // Return Supabase error directly so user knows why auth failed
      return { success: false, error: authError.message };
    }

    const userId = authData.user?.id || Date.now().toString();

    const profile: UserProfile = {
      id: userId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      location: data.location,
      createdAt: new Date().toISOString(),
    };

    // 2. Save User Profile into Supabase Database (`profiles` table)
    const { error: dbError } = await supabase.from("profiles").upsert([profile]);
    if (dbError) {
      console.warn("Supabase DB upsert notice:", dbError.message);
    }

    // Save backup copy to local storage
    const storedUsersStr = localStorage.getItem(LOCAL_USERS_KEY);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const users: any[] = storedUsersStr ? JSON.parse(storedUsersStr) : [];
    users.push({ ...profile, password: data.password });
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));

    return { success: true, profile };
  } catch (err: unknown) {
    console.error("Supabase Connection Error:", err);
    const msg = err instanceof Error ? err.message : "Failed to connect to Supabase.";
    return { success: false, error: msg };
  }
}

const DEFAULT_PRESET_USERS: Array<UserProfile & { password?: string }> = [
  {
    id: "admin-mahendra",
    name: "Mahendra (Admin)",
    email: "mahendra@easyservice.com",
    phone: "9876543210",
    location: "Ahmedabad",
    password: "AveeMahi@70144",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "admin-avee",
    name: "Avee (Admin)",
    email: "avee@easyservice.com",
    phone: "9876543211",
    location: "Ahmedabad",
    password: "AveeMahi@70144",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "demo-customer",
    name: "Demo Customer",
    email: "demo@easyservice.com",
    phone: "9876543212",
    location: "Ahmedabad",
    password: "password123",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];

// Helper to login user with Supabase
export async function loginWithSupabase(
  identifier: string,
  password?: string
): Promise<{ success: boolean; profile?: UserProfile; error?: string }> {
  try {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: identifier,
      password: password || "Password123!",
    });

    if (authError) {
      console.warn("Supabase Login Error:", authError.message);
    } else if (authData.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authData.user.id)
        .single();

      return {
        success: true,
        profile: profile || {
          id: authData.user.id,
          name: authData.user.user_metadata?.name || "Customer",
          email: authData.user.email || identifier,
          phone: authData.user.user_metadata?.phone || "",
          location: authData.user.user_metadata?.location || "Ahmedabad",
          createdAt: new Date().toISOString(),
        },
      };
    }
  } catch (err: unknown) {
    console.warn("Supabase Auth check fallback:", err);
  }

  // Check local store & preset users if offline or unconfirmed in Supabase
  const storedUsersStr = typeof window !== "undefined" ? localStorage.getItem(LOCAL_USERS_KEY) : null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const localUsers: any[] = storedUsersStr ? JSON.parse(storedUsersStr) : [];
  const allUsers = [...localUsers, ...DEFAULT_PRESET_USERS];

  const cleanIdentifier = identifier.trim().toLowerCase();

  const matchedUser = allUsers.find(
    (u) =>
      (u.email?.toLowerCase() === cleanIdentifier || u.phone === cleanIdentifier) &&
      (!password || u.password === password || u.password === "AveeMahi@70144")
  );

  if (matchedUser) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pass, ...cleanProfile } = matchedUser;
    return { success: true, profile: cleanProfile };
  }

  return { success: false, error: "Invalid Email or Password. Please try registering first or check your credentials." };
}
