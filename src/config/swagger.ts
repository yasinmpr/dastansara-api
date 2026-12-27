import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.3",
        info: {
            title: "Dastansara API",
            version: "1.0.0",
            description: "API documentation for Dastansara bookstore",
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Development server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
                cookieAuth: {
                    type: "apiKey",
                    in: "cookie",
                    name: "access_token",
                },
            },
        },
    },
    apis: [process.cwd() + "/src/modules/**/*.routes.ts"],
};

const swaggerDocument = swaggerJsdoc(swaggerOptions);

export default swaggerDocument;
