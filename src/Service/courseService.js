import { supabase } from "../Config/supabase.js";

export async function getCourses() {
  const { data, error } = await supabase.from('courses').select('*');
  if (error) throw error;
  return data;
}

export async function createCourse(courseData) {
  const { data, error } = await supabase.from('courses').insert([courseData]);
  if (error) throw error;
  return data;
}

export async function deleteCourse(id) {
  const { data, error } = await supabase.from('courses').delete().eq('course_id', id);
  if (error) throw error;
  return data;
}