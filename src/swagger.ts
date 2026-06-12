import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "AI Dev Tools API",
      version: "1.0.0",
      description: "AI-powered developer toolkit built with Node.js, TypeScript, and OpenAI API",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
    components: {
      schemas: {
        TestRequest: {
          type: "object",
          required: ["description"],
          properties: {
            description: {
              type: "string",
              example: "Login page: enter email and password, click login button, verify redirect to dashboard",
            },
          },
        },
        LogRequest: {
          type: "object",
          required: ["log"],
          properties: {
            log: {
              type: "string",
              example: "TypeError: Cannot read properties of undefined (reading 'id')",
            },
          },
        },
        CodeRequest: {
          type: "object",
          required: ["code"],
          properties: {
            code: {
              type: "string",
              example: "async function getUser(id) { return await db.query('SELECT * FROM users WHERE id = ' + id); }",
            },
          },
        },
        SuccessResponse: {
          type: "object",
          properties: {
            result: {
              type: "string",
            },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            error: {
              type: "string",
            },
          },
        },
      },
    },
    paths: {
      "/generate-test": {
        post: {
          summary: "Generate Playwright test code",
          description: "Generates Playwright test code from a natural language description",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/TestRequest" },
              },
            },
          },
          responses: {
            "200": {
              description: "Generated test code",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/SuccessResponse" },
                },
              },
            },
            "400": {
              description: "Bad request",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            "500": {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/analyze-log": {
        post: {
          summary: "Analyze error log",
          description: "Analyzes error logs and explains what went wrong, why, and how to fix it",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LogRequest" },
              },
            },
          },
          responses: {
            "200": {
              description: "Log analysis result",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/SuccessResponse" },
                },
              },
            },
            "400": {
              description: "Bad request",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            "500": {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/review-code": {
        post: {
          summary: "Review code",
          description: "Analyzes code and provides feedback on quality, bugs, performance, and security",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CodeRequest" },
              },
            },
          },
          responses: {
            "200": {
              description: "Code review result",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/SuccessResponse" },
                },
              },
            },
            "400": {
              description: "Bad request",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
            "500": {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: [],
};

export const swaggerSpec = swaggerJsdoc(options);