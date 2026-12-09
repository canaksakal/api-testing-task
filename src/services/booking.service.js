import { api } from "../clients/api.client.js";

const withToken = (token) => ({
  headers: { Cookie: `token=${token}` },
});

export const createBooking = (booking) => api.post("/booking", booking);

export const getBooking = (id) => api.get(`/booking/${id}`);

export const updateBooking = (id, booking, token) =>
  api.put(`/booking/${id}`, booking, withToken(token));

export const deleteBooking = (id, token) =>
  api.delete(`/booking/${id}`, withToken(token));
