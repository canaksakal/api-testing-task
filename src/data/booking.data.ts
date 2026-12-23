import type { Booking } from "../types/booking.types.js";

export const defaultBooking: Booking = {
  firstname: "John",
  lastname: "Doe",
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: "2023-01-01",
    checkout: "2023-01-05",
  },
  additionalneeds: "Breakfast",
};

export const updatedBookingData: Partial<Booking> = {
  firstname: "Jane",
  totalprice: 200,
  additionalneeds: "Dinner",
};
