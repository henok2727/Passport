import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://egscpqltdmqnvhqhvmsc.supabase.co';
const supabaseAnonKey = 'sb_publishable_Awkgu4uxKzbmQesyZAgg_w_UBcpaBml';
export const supabase = createClient(supabaseUrl, supabaseAnonKey);