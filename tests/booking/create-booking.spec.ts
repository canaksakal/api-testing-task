import { expect } from "chai";
import { getToken } from "../../src/Core/services/auth.service.js";
import {
  buildBooking,
  createTestBooking,
  cleanupBookings,
} from "../../src/Business/helpers/booking.helper.js";

describe("Booking API - create", () => {
  let authToken: string;

  before(async () => {
    authToken = await getToken();
  });

  afterEach(async () => {
    await cleanupBookings(authToken);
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
