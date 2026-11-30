import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import fs from "node:fs";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const ca = fs.readFileSync(
  new URL("../../certs/aiven-ca.pem", import.meta.url),
  "utf8"
);


const url = new URL(connectionString);
url.searchParams.delete("sslmode");

const adapter = new PrismaPg({
  connectionString: url.toString(),
  ssl: { ca, rejectUnauthorized: true },
});
const prisma = new PrismaClient({
  adapter,
});

export { prisma };