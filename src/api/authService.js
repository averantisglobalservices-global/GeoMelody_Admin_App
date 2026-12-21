import api from "./axiosInstance";


export const  loginApi = (payload) => {
  return api.post("/auth/login", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};


export const  musicGenresGetApi = () => {
  return api.get("/music-genres", {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  musicGenresAddApi = (payload) => {
  return api.post("/music-genres", payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const  musicGenresDeleteApi = (payload) => {
  return api.delete(`/music-genres/${payload}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  musicLanguageGetApi = () => {
  return api.get("/languages", {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  musicLanguageAddApi = (payload) => {
  return api.post("/languages", payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const  musicLanguageDeleteApi = (payload) => {
  return api.delete(`/languages/${payload}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};





