import { kyNonAuthentication } from "@/config/ky.config";
import { HTTPError } from "ky";
import type { FieldErrors, FieldValues } from "react-hook-form";
import { toast } from "sonner";
import { match } from "ts-pattern";
import { safeParseInteger } from "./type-guard.misc";

export function documentDispatchEvent<
  T extends keyof GlobalEventHandlersEventMap,
  U extends GlobalEventHandlersEventMap[T] extends CustomEvent<infer TDetail>
    ? TDetail
    : never
>(eventName: T, detail: U) {
  document.dispatchEvent(
    new CustomEvent(eventName, {
      detail,
    })
  );
}

export function toastDisplayValidateError<
  T extends FieldValues,
  U extends FieldErrors<T>
>(
  error: U,
  customMessageCallback?: (fieldName: string, fieldError: U[keyof U]) => string
) {
  for (const [field, fieldError] of Object.entries(error)) {
    if (!fieldError) return;
    if (customMessageCallback) {
      toast.error(
        customMessageCallback(field, fieldError as unknown as U[keyof U])
      );
      return;
    }
    if (typeof fieldError.message === "string") {
      toast.error(fieldError.message);
      return;
    }
    toast.error(JSON.stringify(fieldError));
  }
}

export function isValidSize(
  currentSizeBytes: number,
  compareSizeUnit: number,
  unit: "KB" | "MB" | "GB" = "KB"
) {
  const compareSizeBytes = match(unit)
    .with("KB", () => compareSizeUnit * 1024)
    .with("MB", () => compareSizeUnit * 1024 ** 2)
    .with("GB", () => compareSizeUnit * 1024 ** 3)
    .exhaustive();
  return currentSizeBytes <= compareSizeBytes;
}

export function formatSize(
  currentSizeBytes: number,
  unit: "KB" | "MB" | "GB" = "KB"
) {
  return match(unit)
    .with("KB", () => currentSizeBytes / 1024)
    .with("MB", () => currentSizeBytes / 1024 ** 2)
    .with("GB", () => currentSizeBytes / 1024 ** 3)
    .exhaustive()
    .toFixed(2)
    .concat(` ${unit}`);
}

export function formatNumber(
  number: number,
  locales = "en-US",
  options?: Intl.NumberFormatOptions
) {
  return new Intl.NumberFormat(locales, options).format(number);
}

export async function getFileUrlContentType(fileUrl: string) {
  const response = await kyNonAuthentication
    .head(fileUrl, { prefixUrl: "", mode: "cors" })
    .catch((reason) => {
      if (reason instanceof HTTPError) {
        return reason.response;
      }
      return undefined;
    });
  return response?.headers.get("Content-Type");
}
export async function getFileUrlContentLength(fileUrl: string) {
  const response = await kyNonAuthentication
    .head(fileUrl, { prefixUrl: "", mode: "cors" })
    .catch((reason) => {
      if (reason instanceof HTTPError) {
        return reason.response;
      }
      return undefined;
    });
  const contentLengthString = response?.headers.get("Content-Length");
  return safeParseInteger(contentLengthString ?? "0");
}

export function fileSize(b: number) {
  let bytes = b;
  let u = 0;
  const s = 1024;
  while (bytes >= s || -bytes >= s) {
    bytes /= s;
    u++;
  }
  return `${(u ? `${bytes.toFixed(2)} ` : bytes) + " KMGTPEZY"[u]}B`;
}

export function generatePlanLink({
  staff_id,
  staff_name,
  staff_email,
  group_id,
  pp_url,
  group_name,
}: {
  pp_url: string;
  staff_id: string;
  staff_name: string;
  staff_email: string;
  group_id: string;
  group_name: string;
}) {
  return `https://docs.google.com/forms/d/e/1FAIpQLSf9EIXVe0B6ENsS5An3mQJpV7YabEZKwEcvVZsS6YILuY8RSw/viewform?usp=${pp_url}&entry.28162337=${staff_id}&entry.1975862286=${staff_name}&entry.124811506=${staff_email}&entry.972000568=${group_id}&entry.1258311019=${group_name}`;
}
