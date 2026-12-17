
const SUPABASE_URL = "https://gxkemjbqzrjalepgrvos.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_j5oCjloKAFi2MYkZMODUHQ_SXoqptby";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

window.supabaseClient = supabaseClient;
