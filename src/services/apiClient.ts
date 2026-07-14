import { NEXT_PUBLIC_PREFIX_URL } from "@/constants/env.constants";
import ky, { type NormalizedOptions } from "ky";

const commonAfterResponseHook = async (
  request: Request,
  options: NormalizedOptions,
  response: Response,
) => {
  const data: unknown = await response.json().catch(() => null);
  if (
    data &&
    typeof data === "object" &&
    "status_code" in data &&
    typeof data.status_code === "number"
  ) {
    if (data.status_code === 401) {
      // Handle unauthorized globally, e.g., redirect to login or dispatch event
      if (typeof window !== "undefined") {
        localStorage.removeItem("USER_TOKEN");
        window.location.href = "/login";
      }
    }
    return new Response(JSON.stringify(data), {
      status: data.status_code,
    });
  }
};

const kyDefault = ky.create({
  prefixUrl: NEXT_PUBLIC_PREFIX_URL || "http://localhost:8000/api",
  mode: "cors",
  timeout: 30000,
});

export const apiClient = kyDefault.extend({
  hooks: {
    beforeRequest: [
      async (request) => {
        if (typeof window !== "undefined") {
          const token = localStorage.getItem("USER_TOKEN");
          if (token) {
            request.headers.set("Authorization", `Bearer ${token}`);
          }
        }
      },
    ],
    afterResponse: [commonAfterResponseHook],
  },
});

export const apiNonAuthClient = kyDefault.extend({});
