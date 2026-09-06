import { supabase } from '../config/supabase.js';

export const getStudents = async () => {
    const { data, error } = await supabase.from('students').select('*');
    if (error) {
        console.error('Error fetching students:', error);
        throw error;
    }
    return data;
};

export const deleteStudent = async (studentId) => {
    const { data, error } = await supabase.from('students').delete().eq('student_id', studentId);
    if (error) {
        console.error('Error deleting student:', error);
        throw error;
    }
    return data;
};
export async function createStudent(student) {
    const { data, error } = await supabase.from('students').insert([student]);
    if (error) {
        console.error('Error creating student:', error);
        throw error;
    }
    return data;
};

