import { commonAPI } from "./commonAPI";
import { BASE_URL } from "./serverUrl";

// Add new food
export const addDataAPI = async (data) => {
  return await commonAPI("POST", `${BASE_URL}/foods`, data);
};

// Get all foods
export const getAllDataAPI = async () => {
  return await commonAPI("GET", `${BASE_URL}/foods`, "");
};

// Delete food
export const deleteDataAPI = async (id) => {
  return await commonAPI("DELETE", `${BASE_URL}/foods/${id}`, {});
};

// Update food
export const updateDataAPI = async (id, data) => {
  return await commonAPI("PUT", `${BASE_URL}/foods/${id}`, data);
};
