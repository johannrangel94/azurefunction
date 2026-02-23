import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { okJson } from "../shared/http/httpResponse";
import { handleError } from "../shared/http/handleError";
import { validateJwtFromRequest } from "../shared/auth/validateJwt";
import { acquireSharePointTokenOnBehalfOf } from "../shared/auth/obo";

app.http("spGroupCreate", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "tools/spGroup_create",
  handler: async (req: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> => {
    try {
        const authHeader = req.headers.get("authorization") || undefined;
        const auth = await validateJwtFromRequest(authHeader);

        const userAccessToken = authHeader!.replace(/^Bearer\s+/i, "");

        const spToken = await acquireSharePointTokenOnBehalfOf(userAccessToken);

        return okJson({
        caller: auth.oid,
        spTokenObtained: !!spToken
        }, 200);

    } catch (e: any) {
        return handleError(e);
    }
  }
});