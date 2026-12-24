import { api } from "../clients/api.client.js";
import { HeadersHelper } from "../helpers/headers.helper.js";
import type { Booking, CreateBookingResponse } from "../../Data/types/booking.types.js";
import { ENDPOINTS } from "../config/endpoints.js";

export const createBooking = (booking: Booking) =>
  api.post<CreateBookingResponse>(ENDPOINTS.bookings, booking, {
    headers: HeadersHelper.withoutToken(),
  });

export const getBooking = (id: number) =>
  api.get<Booking>(ENDPOINTS.bookingById(id), {
    headers: HeadersHelper.withoutToken(),
  });

export const updateBooking = (id: number, booking: Booking, token: string) =>
  api.put<Booking>(ENDPOINTS.bookingById(id), booking, {
    headers: HeadersHelper.withToken(token),
  });

export const deleteBooking = (id: number, token: string) =>
  api.delete<string>(ENDPOINTS.bookingById(id), {
    headers: HeadersHelper.withToken(token),
  });