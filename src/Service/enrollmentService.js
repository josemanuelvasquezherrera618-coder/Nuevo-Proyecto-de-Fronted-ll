import { supabase } from "../Config/supabase.js";

export async function getEnrollments() {
  const { data, error } = await supabase.from('enrollments').select('*, students(*), courses(*)');
  if (error) throw error;
  return data;
}

export async function createEnrollment(enrollmentData) {
  const { data, error } = await supabase.from('enrollments').insert([enrollmentData]);
  if (error) throw error;
  return data;
}