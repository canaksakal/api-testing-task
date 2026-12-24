import { expect } from "chai";
import { createToken } from "../../src/Core/services/auth.service.js";

describe("Auth API", () => {
  it("Should create an auth token with valid credentials", async () => {
    const response = await createToken();

    expect(response.status).to.equal(200);
    expect(response.headers["content-type"]).to.include("application/json");
    expect(response.data).to.have.property("token");
    expect(response.data.token).to.be.a("string");
  });
});
