import axios from "axios";

const API_BASE_URL = "http://localhost:8088/api";
const API_TRACKING = "http://localhost:8093/track";
export const getTracking = async (id) => {
    const res = await axios.get(`${API_TRACKING}/${id}`);
    return res.data;
};


export const getColis = async () => {
  const res = await axios.get(`${API_BASE_URL}/colises`);
  return res.data;
};

export const getColisById = async (id) => {
  const res = await axios.get(`${API_BASE_URL}/colises/${id}`);
  return res.data;
};

export const createColis = async (colis) => {
  const res = await axios.post(`${API_BASE_URL}/colises/add`, colis);
  return res.data;
};

export const updateColis = async (id, colis) => {
  const res = await axios.put(`${API_BASE_URL}/colises/${id}`, colis);
  return res.data;
};

export const deleteColis = async (id) => {
  await axios.delete(`${API_BASE_URL}/colises/${id}`);
};

// 🔹 Ajoute cette fonction pour les stats
export const getColisStats = async () => {
  const res = await axios.get(`${API_BASE_URL}/colises/stats`);
  return res.data;
};
