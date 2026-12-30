import { createClient } from 'https://esm.sh';

const SUPABASE_URL = 'https://sbqmqdnrsjeehaltiexb.supabase.co';
const SUPABASE_KEY = 'sb_publishable_qnNPwPv4BQlmtuAorqkKMQ_lDQ4nhEe';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
