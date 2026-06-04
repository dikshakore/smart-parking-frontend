import API from "./api";

export const addVehicle = (data) =>
  API.post("/vehicle/add", data);

export const getVehicles = () =>
  API.get("/vehicle/all");

export const deleteVehicle = (id) =>
  API.delete(`/vehicle/delete/${id}`);

export const updateVehicle = (id, data) =>
  API.put(`/vehicle/update/${id}`, data);