import api from "./axiosInstance";


export const  loginApi = (payload) => {
  return api.post("/auth/login", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};


export const  musicGenresGetiApi = (payload) => {
  return api.get("/music-genres", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};





