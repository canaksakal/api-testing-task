import { expect } from "chai";
import { getBooking } from "../../src/Core/api/booking.api.js";
import {
  buildBooking,
  setupBooking,
  cleanupBookings,
} from "../../src/Business/services/booking.service.js";
import type { Booking } from "../../src/Data/types/booking.types.js";

describe("Booking API - get", () => {
  let bookingId: number;
  let bookingPayload: Booking;


  beforeEach(async () => {
    bookingPayload = buildBooking();
    bookingId = await setupBooking(bookingPayload);
  });

  afterEach(async () => {
    await cleanupBookings();
  });

  it("Should get the booking by id", async () => {
    const response = await getBooking(bookingId);

    expect(response.status).to.equal(200);
    expect(response.headers["content-type"]).to.include("application/json");
    expect(response.data.firstname).to.equal(bookingPayload.firstname);
    expect(response.data.lastname).to.equal(bookingPayload.lastname);
    expect(response.data.totalprice).to.equal(bookingPayload.totalprice);
    expect(response.data.depositpaid).to.equal(bookingPayload.depositpaid);
    expect(response.data.bookingdates.checkin).to.equal(
      bookingPayload.bookingdates.checkin,
    );
    expect(response.data.bookingdates.checkout).to.equal(
      bookingPayload.bookingdates.checkout,
    );
    expect(response.data.additionalneeds).to.equal(
      bookingPayload.additionalneeds,
    );
  });
});
