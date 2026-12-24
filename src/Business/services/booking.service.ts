import { createBooking, deleteBooking } from "../../Core/api/booking.api.js";
import { getToken } from "../helpers/auth.helper.js";
import { defaultBooking } from "../../Data/booking.data.js";
import type { Booking } from "../../Data/types/booking.types.js";

export const buildBooking = (overrides: Partial<Booking> = {}): Booking => ({
  ...structuredClone(defaultBooking),
  ...overrides,
});

const createdBookingIds: number[] = [];

export async function createTestBooking(payload: Booking = buildBooking()) {
  const response = await createBooking(payload);
  if (response.status === 200) {
    createdBookingIds.push(response.data.bookingid);
  }
  return response;
}

// Setup helper: creates a booking and returns its id
export async function setupBooking(
  payload: Booking = buildBooking(),
): Promise<number> {
  const response = await createTestBooking(payload);
  if (response.status !== 200) {
    throw new Error(
      `Could not create booking: ${response.status} ${JSON.stringify(response.data)}`,
    );
  }
  return response.data.bookingid;
}

export async function cleanupBookings(): Promise<void> {
  if (createdBookingIds.length === 0) return;

  const token = await getToken();
  for (const id of createdBookingIds.splice(0)) {
    await deleteBooking(id, token);
  }
}
