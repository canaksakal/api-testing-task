import { expect } from "chai";
import { getToken } from "../../src/Business/helpers/auth.helper.js";
import { deleteBooking, getBooking } from "../../src/Core/api/booking.api.js";
import {
  setupBooking,
  cleanupBookings,
} from "../../src/Business/services/booking.service.js";

describe("Booking API - delete", () => {
  let bookingId: number;


  beforeEach(async () => {
    bookingId = await setupBooking();
  });

  afterEach(async () => {
    await cleanupBookings();
  });

  it("Should delete the booking using the auth token", async () => {
    const token = await getToken();
    const deleteResponse = await deleteBooking(bookingId, token);

    expect(deleteResponse.status).to.equal(201); // Restful-Booker returns 201 Created for a successful delete

    const getResponse = await getBooking(bookingId);
    expect(getResponse.status).to.equal(404);
    expect(getResponse.data).to.equal("Not Found");
  });
});
