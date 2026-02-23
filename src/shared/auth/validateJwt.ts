import jwt, { JwtHeader, SigningKeyCallback } from "jsonwebtoken";
import jwksRsa from "jwks-rsa";
import { config } from "../config";

export type AuthContext = {
  oid: string;
  tid: string;
  upn?: string;
  name?: string;
  scp?: string;
  raw: any;
};

type HttpErr = Error & { status: number };

function httpError(status: number, message: string): HttpErr {
  const e = new Error(message) as HttpErr;
  e.status = status;
  return e;
}

const jwksClient = jwksRsa({
  jwksUri: `https://login.microsoftonline.com/${config.tenantId}/discovery/v2.0/keys`,
  cache: true,
  cacheMaxEntries: 5,
  cacheMaxAge: 10 * 60 * 1000
});

function getKey(header: JwtHeader, callback: SigningKeyCallback) {
  if (!header.kid) return callback(new Error("Missing kid"));
  jwksClient.getSigningKey(header.kid, (err, key) => {
    if (err) return callback(err);
    callback(null, key.getPublicKey());
  });
}

export async function validateJwtFromRequest(reqAuthHeader?: string): Promise<AuthContext> {
  if (!reqAuthHeader) throw httpError(401, "Missing Authorization header");
  const match = reqAuthHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) throw httpError(401, "Invalid Authorization header");

  const token = match[1];

  const payload = await new Promise<any>((resolve, reject) => {
    jwt.verify(
      token,
      getKey,
      {
        audience: config.apiAudience,
        issuer: config.apiIssuer,
        algorithms: ["RS256"]
      },
      (err, decoded) => {
        if (err) return reject(httpError(401, `Invalid token: ${err.message}`));
        resolve(decoded);
      }
    );
  });

  const oid = payload.oid || payload.sub;
  const tid = payload.tid;

  if (!oid || !tid) throw httpError(401, "Token missing oid/tid");

  return {
    oid,
    tid,
    upn: payload.preferred_username || payload.upn,
    name: payload.name,
    scp: payload.scp,
    raw: payload
  };
}