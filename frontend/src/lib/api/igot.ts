/**
 * iGOT Integration API Service
 * Connects to the VidyaDhara backend iGOT adapter.
 */

const API_BASE = '/api/v1/igot';

async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  // In a real app with Supabase, we would attach the session JWT here.
  // We assume the Next.js API routes or fetch handles cookies if not explicit.
  // For the DEMO_MODE, the backend works either way.
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Unauthorized");
    }
    throw new Error(`iGOT API Error: ${response.statusText}`);
  }
  
  const data = await response.json();
  if (data.responseCode !== "OK") {
    throw new Error(`iGOT Service Error: ${data.responseCode}`);
  }
  return data.result;
}

export const igotApi = {
  getProfile: () => fetchWithAuth('/profile'),
  getCompetencies: () => fetchWithAuth('/competencies'),
  searchCourses: (query: string) => fetchWithAuth(`/courses/search?q=${encodeURIComponent(query)}`),
  getCourseDetails: (courseId: string) => fetchWithAuth(`/courses/${courseId}`),
  getLearningProgress: () => fetchWithAuth('/learning-progress'),
  getWorkAllocation: () => fetchWithAuth('/work-allocation'),
};
