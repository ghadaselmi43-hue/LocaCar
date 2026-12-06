const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "API de réservation",
      version: "1.0.0",
      description: `
        API permettant la gestion des utilisateurs,
        l'authentification et les réservations.
      `
    },

    servers: [
      {
        url: "http://localhost:3000",
        description: "Serveur local"
      }
    ],

    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    }
  },

  apis: ["./routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;