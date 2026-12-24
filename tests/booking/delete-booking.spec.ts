import { expect } from "chai";
import { getToken } from "../../src/Core/services/auth.service.js";
import { deleteBooking } from "../../src/Core/services/booking.service.js";
import {
  setupBooking,
  cleanupBookings,
} from "../../src/Business/helpers/booking.helper.js";
import { getBooking } from "../../src/Core/services/booking.service.js";

describe("Booking API - delete", () => {
  let authToken: string;
  let bookingId: number;

  before(async () => {
    authToken = await getToken();
  });

  beforeEach(async () => {
    bookingId = await setupBooking();
  });

  afterEach(async () => {
    await cleanupBookings(authToken);
  });

  it("Should delete the booking using the auth token", async () => {
    const deleteResponse = await deleteBooking(bookingId, authToken);

    expect(deleteResponse.status).to.equal(201); // Restful-Booker returns 201 Created for a successful delete

    const getResponse = await getBooking(bookingId);
    expect(getResponse.status).to.equal(404);
    expect(getResponse.data).to.equal("Not Found");
  });
});
