import type { RequestConfig } from "../../Data/types/api.types.js";
import { api } from "../clients/api.client.js";
import type { Booking, CreateBookingResponse } from "../../Data/types/booking.types.js";

const withToken = (token: string): RequestConfig => ({
  headers: { Cookie: `token=${token}` },
});

export const createBooking = (booking: Booking) =>
  api.post<CreateBookingResponse>("/booking", booking);

export const getBooking = (id: number) => api.get<Booking>(`/booking/${id}`);

export const updateBooking = (id: number, booking: Booking, token: string) =>
  api.put<Booking>(`/booking/${id}`, booking, withToken(token));

export const deleteBooking = (id: number, token: string) =>
  api.delete<string>(`/booking/${id}`, withToken(token));
