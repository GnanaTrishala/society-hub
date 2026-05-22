import type { AxiosError } from "axios";

import type { ApiError } from "../types/auth";

export function getErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (!error || typeof error !== "object" || !("isAxiosError" in error)) {
    return fallback;
  }

  const axiosError = error as AxiosError<ApiError>;
  const detail = axiosError.response?.data?.detail;

  if (typeof detail === "string") {
    return detail;
  }

  if (Array.isArray(detail) && detail.length > 0) {
    return detail.map((item) => item.msg).join(", ");
  }

  return fallback;
}
