import express from "express";
import type { Express } from "express";
import {
    notFoundHandler,
    errorHandler,
} from "./common/errors/error-handler.js";
import router from "./app.routes.js";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./config/swagger.js";
const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
