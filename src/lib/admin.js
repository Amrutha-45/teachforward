import { supabase } from './supabase';

export const STATUSES = ['pending', 'confirmed', 'waitlisted', 'cancelled'];
const PAGE = 1000; // Supabase returns at most 1000 rows per request by default

export async function fetchAll(table) {
  const rows = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase.from(table).select('*')
      .order('created_at', { ascending: false }).order('id').range(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE) return rows;
  }
}

// .select().single() makes a blocked or missing row show up as an error.
export async function updateStatus(id, status) {
  const { data, error } = await supabase.from('registrations').update({ status }).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteRow(table, id) {
  const { error } = await supabase.from(table).delete().eq('id', id).select().single();
  if (error) throw error;
}
