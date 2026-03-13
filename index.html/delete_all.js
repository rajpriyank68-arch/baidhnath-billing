import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  {
    db: { schema: process.env.SUPABASE_DB_SCHEMA },
    global: {
      headers: {
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      },
    },
  }
);

async function deleteAll() {
  const { error } = await supabase
    .from('bills')
    .delete()
    .neq('id', 0);
  if (error) console.error(error);
  else console.log('All bills deleted');
}

deleteAll();
