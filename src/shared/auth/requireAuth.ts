import { HttpRequest } from "@azure/functions";

export function getBearerToken(req: HttpRequest): string {
  const auth = req.headers.get("authorization") || req.headers.get("Authorization");
  if (!auth) throw Object.assign(new Error("Missing Authorization header"), { status: 401 });

  const match = auth.match(/^Bearer\s+(.+)$/i);
  console.log("Authorization header:", auth, "Match:", match);
  if (!match) throw Object.assign(new Error("Invalid Authorization header"), { status: 401 });

  return match[1];
}