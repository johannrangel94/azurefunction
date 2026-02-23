import { HttpResponseInit } from "@azure/functions";

export function handleError(e: any): HttpResponseInit {
  const status = e?.status || 500;
  const message = e?.message || "Unknown error";
  return {
    status,
    jsonBody: { error: { message } },
    headers: { "Content-Type": "application/json" }
  };
}