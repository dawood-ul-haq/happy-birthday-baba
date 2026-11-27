const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export async function fetchBirthdayDetails() {
  const response = await fetch(`${API_BASE_URL}/api/birthday`);
  if (!response.ok) {
    throw new Error(`Birthday service returned ${response.status}`);
  }
  return response.json();
}
