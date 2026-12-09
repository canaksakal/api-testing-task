import { createBooking, deleteBooking } from "../services/booking.service.js";


// **HARDCODED DATA: I SHOULD MOVE THEM TO DATA FOLDER**

export const buildBooking = (overrides = {}) => ({
  firstname: "John",
  lastname: "Doe",
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: "2023-01-01",
    checkout: "2023-01-05",
  },
  additionalneeds: "Breakfast",
  ...overrides,
});


const createdBookingIds = [];

export async function createTestBooking(payload = buildBooking()) {
  const response = await createBooking(payload);
  if (response.status === 200) {
    createdBookingIds.push(response.data.bookingid);
  }
  return response;
}

// Setup helper: creates a booking and returns its id
export async function setupBooking(payload = buildBooking()) {
  const response = await createTestBooking(payload);
  if (response.status !== 200) {
    throw new Error(
      `Could not create booking: ${response.status} ${JSON.stringify(response.data)}`,
    );
  }
  return response.data.bookingid;
}

// Deletes every booking created since the last cleanup. Results are ignored
// because a booking may already be gone (e.g. after the delete test).
export async function cleanupBookings(token) {
  for (const id of createdBookingIds.splice(0)) {
    await deleteBooking(id, token);
  }
}
