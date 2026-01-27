import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

dotenv.config({
  path: ".env",
});

export default defineConfig({
  dialect: 'postgresql', // Ha beddelin kan
  schema: './config/schema.ts', 

  dbCredentials: {
    // Halkan URL-ka si toos ah u sii, haddii uu error ku siiyo mar kale, 
    // ku dhex qor linkiga dhabta ah ee .env ku dhex jira si aad u tijaabiso.
    url: process.env.DATABASE_URL,
  },
  
  // Tani waa muhiim si looga fogaado 'undefined' error-ka
  verbose: true,
  strict: true,
});