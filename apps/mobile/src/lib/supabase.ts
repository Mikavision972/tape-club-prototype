import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra as {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
};

if (!extra?.supabaseUrl || !extra?.supabaseAnonKey) {
  console.warn('Supabase env vars are not set. Configure EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.');
}

export const supabase = createClient(
  extra?.supabaseUrl ?? '',
  extra?.supabaseAnonKey ?? ''
);


