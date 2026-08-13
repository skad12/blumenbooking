import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().default("Blumen Booking"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3001"),
  NEXT_PUBLIC_API_URL: z
    .string()
    .url()
    .default("http://localhost:3002/api/v1"),
  NEXT_PUBLIC_USE_MOCK: z
    .enum(["true", "false"])
    .default("true")
    .transform((v) => v === "true"),
  NEXT_PUBLIC_WEB_URL: z.string().url().default("http://localhost:3000"),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_USE_MOCK: process.env.NEXT_PUBLIC_USE_MOCK,
  NEXT_PUBLIC_WEB_URL: process.env.NEXT_PUBLIC_WEB_URL,
});

if (!parsed.success) {
  console.error("Invalid environment variables", parsed.error.flatten());
}

export const env = parsed.success
  ? parsed.data
  : {
      NEXT_PUBLIC_APP_NAME: "Blumen Booking",
      NEXT_PUBLIC_APP_URL: "http://localhost:3001",
      NEXT_PUBLIC_API_URL: "http://localhost:3002/api/v1",
      NEXT_PUBLIC_USE_MOCK: true,
      NEXT_PUBLIC_WEB_URL: "http://localhost:3000",
    };

export const APP_NAME = env.NEXT_PUBLIC_APP_NAME;
export const APP_URL = env.NEXT_PUBLIC_APP_URL;
export const API_URL = env.NEXT_PUBLIC_API_URL;
export const USE_MOCK = env.NEXT_PUBLIC_USE_MOCK;
export const WEB_URL = env.NEXT_PUBLIC_WEB_URL;
