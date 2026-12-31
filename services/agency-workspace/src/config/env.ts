
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  PORT: z.coerce
    .number()
    .int()
    .min(1)
    .max(65535)
    .default(3002),

  HOST: z
    .string()
    .trim()
    .min(1)
    .default("127.0.0.1"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const errors = result.error.issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));

  console.error("Invalid environment configuration:", errors);

  throw new Error("Environment validation failed");
}

export const env = result.data;
