const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = {
  get: async (endpoint: string) => {
    const res = await fetch(`${API_URL}/${endpoint}`);
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || `Error fetching ${endpoint}`);
    }
    return res.json();
  },
  
  post: async (endpoint: string, data: any) => {
    const res = await fetch(`${API_URL}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || `Error posting to ${endpoint}`);
    }
    
    // Some endpoints might not return JSON on success
    return res.json().catch(() => ({}));
  }
};
