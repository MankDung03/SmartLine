import { NEXT_PUBLIC_PREFIX_URL } from "@/constants/env.constants";
import { USER_TOKEN } from "@/constants/localStorageKey";
import { documentDispatchEvent } from "@/misc/helper.misc";
import ky, { HTTPError, type NormalizedOptions } from "ky";

const commonAfterResponseHook = async (
  request: Request,
  options: NormalizedOptions,
  response: Response,
) => {
  const data: unknown = await response.json();
  if (
    data &&
    typeof data === "object" &&
    "status_code" in data &&
    typeof data.status_code === "number"
  ) {
    if (data.status_code === 401) {
      documentDispatchEvent("logout", {})
    }
    return new Response(JSON.stringify(data), {
      status: data.status_code,
    });
  }
};

const kyDefault = ky.create({
  prefixUrl: NEXT_PUBLIC_PREFIX_URL,
  mode: "cors",
  timeout: 600_000,
});

export const kyNonAuthentication = kyDefault.extend({});

const kyInstance = kyDefault.extend({
  hooks: {
    beforeRequest: [
      async (request) => {
        const authData = localStorage.getItem(USER_TOKEN)
        if (!authData) return
        const parseAuthData: unknown = JSON.parse(authData)
        if (!parseAuthData) return
        if (typeof parseAuthData === "object" && "token" in parseAuthData && typeof parseAuthData.token === "string") {
          request.headers.set("Authorization", `Bearer ${parseAuthData.token}`);
        }
      },
    ],
    afterResponse: [commonAfterResponseHook],
  },
});


export default kyInstance;