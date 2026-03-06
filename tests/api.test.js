import { apiClient } from "../src/services/api.js";
import { getToken } from "../src/utils/auth.js";

jest.mock("../src/utils/auth.js", () => ({
  getToken: jest.fn(),
}));

describe("api client", () => {
  test("uses base URL from environment", () => {
    expect(apiClient.defaults.baseURL).toBe(
      import.meta.env.VITE_API_URL
    );
  });

  test("adds Authorization header when token is present", async () => {
    getToken.mockReturnValue("test-token");

    const interceptor = apiClient.interceptors.request.handlers[0];
    const config = await interceptor.fulfilled({ headers: {} });

    expect(config.headers.Authorization).toBe("Bearer test-token");
  });
});

