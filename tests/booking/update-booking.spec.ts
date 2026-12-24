import { expect } from "chai";
import { getToken } from "../../src/Business/helpers/auth.helper.js";
import { updateBooking } from "../../src/Core/api/booking.api.js";
import {
  buildBooking,
  setupBooking,
  cleanupBookings,
} from "../../src/Business/services/booking.service.js";
import { updatedBookingData } from "../../src/Data/booking.data.js";

describe("Booking API - update", () => {
  let bookingId: number;

  beforeEach(async () => {
    bookingId = await setupBooking();
  });

  afterEach(async () => {
    await cleanupBookings();
  });

  it("Should update the booking using the auth token", async () => {
    const updatedPayload = buildBooking(updatedBookingData);
    const token = await getToken();
    const response = await updateBooking(bookingId, updatedPayload, token);

    expect(response.status).to.equal(200);
    expect(response.headers["content-type"]).to.include("application/json");
    expect(response.data.firstname).to.equal(updatedPayload.firstname);
    expect(response.data.lastname).to.equal(updatedPayload.lastname);
    expect(response.data.totalprice).to.equal(updatedPayload.totalprice);
    expect(response.data.depositpaid).to.equal(updatedPayload.depositpaid);
    expect(response.data.bookingdates.checkin).to.equal(
      updatedPayload.bookingdates.checkin,
    );
    expect(response.data.bookingdates.checkout).to.equal(
      updatedPayload.bookingdates.checkout,
    );
    expect(response.data.additionalneeds).to.equal(
      updatedPayload.additionalneeds,
    );
    expect(response.data).to.deep.equal(updatedPayload);
  });
});
