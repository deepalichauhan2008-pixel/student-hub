const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || 'Something went wrong');
  return result;
}
export const getStudents = (params = {}) => {
  const query = new URLSearchParams(Object.entries(params).filter(([,v]) => v !== ''));
  return request(`/students?${query}`);
};
export const getDashboard = () => request('/dashboard');
export const createStudent = data => request('/students', { method:'POST', body:JSON.stringify(data) });
export const updateStudent = (id,data) => request(`/students/${id}`, { method:'PUT', body:JSON.stringify(data) });
export const deleteStudent = id => request(`/students/${id}`, { method:'DELETE' });
