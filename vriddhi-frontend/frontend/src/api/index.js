const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function api(path, options = {}) {
  const url = API + path;
  console.log(`API call: ${options.method || 'GET'} ${url}`);
  
  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    if (!res.ok) {
      const msg = await res.text();
      const error = new Error(`API Error ${res.status}: ${msg}`);
      error.status = res.status;
      throw error;
    }

    const data = await res.json();
    console.log(`API response from ${url}:`, data);
    return data;
  } catch (err) {
    // Handle network errors
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      const networkError = new Error(`Network error: Cannot connect to ${url}. Make sure the backend server is running.`);
      networkError.isNetworkError = true;
      throw networkError;
    }
    throw err;
  }
}

// ==== FARMS ====
export const getFarms = () => api("/farms");
export const createFarm = (data) =>
  api("/farms", { method: "POST", body: JSON.stringify(data) });
export const updateFarm = (id, data) =>
  api(`/farms/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteFarm = (id) =>
  api(`/farms/${id}`, { method: "DELETE" });

// ==== EQUIPMENT ====
export const getEquipment = () => api("/equipment");

// ==== EXPERTS ====
export const getExperts = (category = "") =>
  api(`/experts${category ? `?category=${encodeURIComponent(category)}` : ""}`);

// ==== COST CALCULATOR ====
export const calculateCosts = (payload) =>
  api("/calculate-costs", { method: "POST", body: JSON.stringify(payload) });

// ==== WEATHER ====
export const getWeather = () => api("/weather");

// ==== DASHBOARD ====
export const getDashboardStats = () => api("/dashboard-stats");

// ==== CHAT ====
export const sendExpertMessage = (expertId, message, user_name = "Farmer") =>
  api(`/chat/expert/${expertId}/message`, {
    method: "POST",
    body: JSON.stringify({ message, user_name }),
  });

export const getExpertMessages = (expertId) =>
  api(`/chat/expert/${expertId}/messages`);

export const getFarm = (id) => api(`/farms/${id}`);

export const listProduce = (farmId, payload) =>
  api(`/farms/${farmId}/produce`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

// ==== ENVIRONMENT ====
export const getEnvironment = () => api("/env");

// ==== CROP RECOMMENDATION ====
export const getCropRecommendations = (payload) =>
  api("/recommend-crop", {
    method: "POST",
    body: JSON.stringify(payload),
  });