
import { createClient } from '@supabase/supabase-js';

// No Netlify/Vercel, você deve configurar estas variáveis de ambiente.
// Aqui usamos placeholders caso não estejam definidas para não quebrar a compilação.
const supabaseUrl = (process.env as any).SUPABASE_URL || 'https://sua-url.supabase.co';
const supabaseAnonKey = (process.env as any).SUPABASE_ANON_KEY || 'sua-chave-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
