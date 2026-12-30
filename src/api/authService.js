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


// plan Type

export const  SubscriptionPlanTypeGetApi = () => {
  return api.get("/plan-types", {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionActivePlanTypeGetApi = () => {
  return api.get("/plan-types/active", {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionPlanTypeAddApi = (payload) => {
  return api.post("/plan-types", payload, {
    headers: {
       "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionPlanTypeDeleteApi = (payload) => {
  return api.delete(`/plan-types/${payload}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionPlanTypeStatusApi = (payload) => {
  return api.patch(`/plan-types/${payload.id}`,payload.status,  {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionPlanTypeDetailsApi = (payload) => {
  return api.get(`/plan-types/${payload}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionPlanTypeUpdateApi = (payload) => {

  return api.patch(`/plan-types/${payload.id}`,payload.payload,  {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

// user subscription

export const  SubscriptionUserGetApi = () => {
  return api.get("/user-subscription-plans", {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionUserAddApi = (payload) => {
  return api.post("/user-subscription-plans", payload, {
    headers: {
       "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionUserDeleteApi = (payload) => {
  return api.delete(`/user-subscription-plans/${payload}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionUserStatusApi = (payload) => {
  return api.patch(`/user-subscription-plans/${payload.id}`,payload.status,  {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionUserDetailsApi = (payload) => {
  return api.get(`/user-subscription-plans/${payload}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const  SubscriptionUserUpdateApi = (payload) => {

  return api.patch(`/user-subscription-plans/${payload.id}`,payload.payload,  {
    headers: {
      "Content-Type": "application/json",
    },
  });
};


