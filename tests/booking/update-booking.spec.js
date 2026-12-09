import { expect } from "chai";
import { getToken } from "../../src/services/auth.service.js";
import { updateBooking } from "../../src/services/booking.service.js";
import {
  buildBooking,
  setupBooking,
  cleanupBookings,
} from "../../src/helpers/booking.helper.js";

describe("Booking API - update", () => {
  let authToken;
  let bookingId;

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

    // **HARDCODED DATA: I SHOULD MOVE THEM TO DATA FOLDER**
    const updatedPayload = buildBooking({
      firstname: "Jane",
      totalprice: 200,
      additionalneeds: "Dinner",
    });

    const response = await updateBooking(bookingId, updatedPayload, authToken);

    expect(response.status).to.equal(200);
    expect(response.headers["content-type"]).to.include("application/json");
    expect(response.data.firstname).to.equal("Jane");
    expect(response.data.totalprice).to.equal(200);
    // expect(response.data).to.deep.equal(updatedPayload);
  });
});
