import axios from "axios";

const api = axios.create({

    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1",

    withCredentials:true

});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("user");
            localStorage.removeItem("accessToken");

            if (window.location.pathname !== "/login") {
                window.location.assign("/login");
            }
        }

        return Promise.reject(error);
    }
);

export default api;