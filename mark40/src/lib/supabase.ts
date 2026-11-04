import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://iagiwxubtgauawqkqmaf.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_x-DdMZAe9V86CWpK_xnLtA_miMjH9Fv';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export type UserProgress = {
  id: string;
  user_id: string;
  path: 'python' | 'c' | 'frontend';
  level: number;
  mission: number;
  mission_title: string;
  xp_earned: number;
  hints_used: number;
  completed: boolean;
  attempt_number: number;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  email: string;
  username: string;
  total_xp: number;
  created_at: string;
};
