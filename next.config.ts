import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The SQLite database file is generated at build time (see the Vercel
  // build command in README.md: `prisma migrate deploy && npm run seed`)
  // but Next.js can't statically detect that Prisma opens it via a
  // connection string, so it has to be included in the serverless
  // function's file trace explicitly.
  outputFileTracingIncludes: {
    "/*": ["./prisma/dev.db"],
  },
};

export default nextConfig;
