import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-4ab23f24`;

// Helper function for API calls
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${publicAnonKey}`,
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(`API Error on ${endpoint}:`, data);
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error(`Network error on ${endpoint}:`, error);
    throw error;
  }
}

// API Functions

export const api = {
  // Health check
  async healthCheck() {
    return apiCall('/health');
  },

  // Seed sample data
  async seedData() {
    return apiCall('/seed', { method: 'POST' });
  },

  // Trips
  async getTrips(filters?: {
    date?: string;
    from?: string;
    to?: string;
    minPrice?: number;
    maxPrice?: number;
  }) {
    const params = new URLSearchParams();
    if (filters?.date) params.append('date', filters.date);
    if (filters?.from) params.append('from', filters.from);
    if (filters?.to) params.append('to', filters.to);
    if (filters?.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice.toString());

    const query = params.toString() ? `?${params.toString()}` : '';
    return apiCall(`/trips${query}`);
  },

  async getTripById(tripId: string) {
    return apiCall(`/trips/${tripId}`);
  },

  async createTrip(tripData: {
    driverId: string;
    from: string;
    to: string;
    date: string;
    time: string;
    price: number;
    seats: number;
    carModel?: string;
    preferences?: string[];
  }) {
    return apiCall('/trips', {
      method: 'POST',
      body: JSON.stringify(tripData),
    });
  },

  // Smart Search with AI
  async search(searchParams: {
    userId?: string;
    from?: string;
    to?: string;
    date?: string;
    preferences?: string[];
    sortBy?: string;
  }) {
    return apiCall('/search', {
      method: 'POST',
      body: JSON.stringify(searchParams),
    });
  },

  // Bookings
  async createBooking(bookingData: {
    userId: string;
    tripId: string;
    seats: number;
  }) {
    return apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  async getUserBookings(userId: string) {
    return apiCall(`/user/${userId}/bookings`);
  },

  // User Profile
  async getUserProfile(userId: string) {
    return apiCall(`/user/${userId}/profile`);
  },

  // ==========================================
  // Route Alerts (Premium Feature)
  // ==========================================
  
  async createAlert(alertData: {
    userId: string;
    from: string;
    to: string;
    date?: string;
    preferences?: string[];
  }) {
    return apiCall('/alerts', {
      method: 'POST',
      body: JSON.stringify(alertData),
    });
  },

  async getUserAlerts(userId: string) {
    return apiCall(`/user/${userId}/alerts`);
  },

  async deleteAlert(alertId: string) {
    return apiCall(`/alerts/${alertId}`, {
      method: 'DELETE',
    });
  },

  async getUserNotifications(userId: string) {
    return apiCall(`/user/${userId}/notifications`);
  },
};