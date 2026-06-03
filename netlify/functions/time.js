// A Netlify Function to return the current server time.

exports.handler = async (event, context) => {
    try {
        const now = new Date();
        return {
            statusCode: 200,
            body: `The current server time is: ${now.toISOString()}`,
        };
    } catch (error) {
        return { statusCode: 500, body: error.toString() };
    }
};