// A basic Netlify Function to return a greeting.

exports.handler = async (event, context) => {
    // For more details, see https://docs.netlify.com/functions/build-with-javascript/#synchronous-function-format
    try {
        const subject = event.queryStringParameters.name || 'World';
        return {
            statusCode: 200,
            body: `Hello, ${subject} from Netlify Function!`,
        };
    } catch (error) {
        return { statusCode: 500, body: error.toString() };
    }
};