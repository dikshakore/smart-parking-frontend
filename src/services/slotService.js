import API from "./api";

export const createSlot = (data) =>
  API.post("/slot/create", data);

export const getSlots = () =>
  API.get("/slot/all");

export const availableSlots = (slotType) =>
  API.get(`/slot/available?slotType=${slotType}`);


export const deleteSlot = (id) =>
  API.delete(`/slot/delete/${id}`);