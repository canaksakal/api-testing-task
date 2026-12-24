import { expect } from "chai";
import { getToken } from "../../src/Core/services/auth.service.js";
import { updateBooking } from "../../src/Core/services/booking.service.js";
import {
  buildBooking,
  setupBooking,
  cleanupBookings,
} from "../../src/Business/helpers/booking.helper.js";
import { updatedBookingData } from "../../src/Data/booking.data.js";

describe("Booking API - update", () => {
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

  it("Should update the booking using the auth token", async () => {
    const updatedPayload = buildBooking(updatedBookingData);
    const response = await updateBooking(bookingId, updatedPayload, authToken);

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
