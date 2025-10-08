import type { NextConfig } from "next";
import nextPWA from "@ducanh2912/next-pwa";

// This file relies on type inference from Next.js.
// Instead of suppressing all errors with ts-nocheck,
// enable 'skipLibCheck' in your tsconfig for better type checking.

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
};

const withPWA = nextPWA({
  dest: "public",
  register: true,
  disable: process.env.NODE_ENV === "development",
});

export default withPWA(nextConfig);
