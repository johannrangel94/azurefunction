// este modulo exporta una clase HttpResponse que implementa la interfaz HttpResponseInit de Azure Functions
import { HttpResponseInit } from '@azure/functions';


/**
 * Esta función devuelve una respuesta HTTP con el cuerpo en formato JSON y el código de estado especificado.
 * @param body El cuerpo de la respuesta en formato JSON.
 * @param status El código de estado HTTP.
 * @returns Un objeto HttpResponseInit que puede ser devuelto por una función de Azure.
 */
export function okJson(body: any, status = 200): HttpResponseInit {
    return {
        status,
        jsonBody: body,
        headers: { "Content-Type": "application/json" },
    };
}