import { ConfidentialClientApplication } from "@azure/msal-node";

const cca = new ConfidentialClientApplication({
  auth: {
    clientId: process.env.AAD_CLIENT_ID!,
    clientSecret: process.env.AAD_CLIENT_SECRET!,
    authority: `https://login.microsoftonline.com/${process.env.AAD_TENANT_ID}`
  }
});

export async function acquireSharePointTokenOnBehalfOf(userAccessToken: string): Promise<string> {
  const scope = `https://${process.env.SP_HOST}/.default`;

  const result = await cca.acquireTokenOnBehalfOf({
    oboAssertion: userAccessToken,
    scopes: [scope]
  });

  if (!result?.accessToken) {
    const e: any = new Error("OBO failed");
    e.status = 500;
    throw e;
  }

  return result.accessToken;
}