// A Netlify Function that echoes back query parameters or body content.

exports.handler = async (event, context) => {
    try {
        let responseBody = 'No parameters or body provided.';

        if (event.queryStringParameters) {
            responseBody = `Query Parameters: ${JSON.stringify(event.queryStringParameters, null, 2)}`;
        } else if (event.body) {
            responseBody = `Request Body: ${event.body}`;
        }

        return {
            statusCode: 200,
            body: `Echo from Netlify Function: 
${responseBody}`,
        };
    } catch (error) {
        return { statusCode: 500, body: error.toString() };
    }
};