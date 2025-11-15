import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export const getHabits = async () => {
  const res = await axios.get(`${BASE_URL}/habits`);
  return res.data; // expecting an array of habits
};

export const checkinHabit = async (id) => {
  await axios.post(`${BASE_URL}/habits/${id}/checkin`);
};
