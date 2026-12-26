import { Sequelize } from "sequelize";
import { env } from "./env.js";

const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASSWORD, {
    host: env.DB_HOST,
    port: env.DB_PORT,
    dialect: "mysql",
    timezone: "+00:00",
    dialectOptions: { charset: "utf8mb4" },
    logging: false,
    define: { underscored: true },
});

export default sequelize;
