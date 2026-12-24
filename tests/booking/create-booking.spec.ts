import { expect } from "chai";
import {
  buildBooking,
  createTestBooking,
  cleanupBookings,
} from "../../src/Business/services/booking.service.js";

describe("Booking API - create", () => {

  afterEach(async () => {
    await cleanupBookings();
  });

  it("Should create a booking", async () => {
    const payload = buildBooking();

    const response = await createTestBooking(payload);

    expect(response.status).to.equal(200);
    expect(response.headers["content-type"]).to.include("application/json");
    expect(response.data).to.have.property("bookingid");
    expect(response.data.booking).to.deep.equal(payload);
  });
});
