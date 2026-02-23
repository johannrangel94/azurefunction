import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";
import { okJson } from "../shared/http/httpResponse";

app.http('health', {
    methods: ['GET'],
    authLevel: 'anonymous',
    route: 'health',
    handler: async (req: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> => {
        return okJson({ ok: true, ts: new Date().toISOString() }, 200);
    }
});
