import axios from "axios";

const api = axios.create({
	baseURL: `${import.meta.env.VITE_BACK_END_URL}/api`,
	withCredentials: true, // Include client's cookies when making request
});

export default api;
