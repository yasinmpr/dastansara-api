import "dotenv/config";
import Joi from "joi";

interface Env {
    NODE_ENV: "development" | "test" | "production";
    PORT: number;
    DB_HOST: string;
    DB_PORT: number;
    DB_NAME: string;
    DB_USER: string;
    DB_PASSWORD: string;
}

const schema = Joi.object<Env>({
    NODE_ENV: Joi.string()
        .valid("development", "test", "production")
        .default("development"),
    PORT: Joi.number().port().default(3000),

    DB_HOST: Joi.string().required(),
    DB_PORT: Joi.number().port().default(3306),
    DB_NAME: Joi.string().required(),
    DB_USER: Joi.string().required(),
    DB_PASSWORD: Joi.string().allow("").required(),
}).unknown(true);

const { value, error } = schema.validate(process.env, { abortEarly: false });

if (error) {
    throw new Error(`Invalid environment variables: ${error.message}`);
}

export const env = value as Env;
