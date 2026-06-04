import API from "./api";

export const vehicleEntry = (data) =>
  API.post("/booking/entry", data);

export const vehicleExit = (id) =>
  API.put(`/booking/exit/${id}`);

export const getBookings = () => {
  return API.get("/booking/all");
};