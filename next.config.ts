import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // levels.yaml is read with fs at runtime; make sure it ships with the serverless functions.
  outputFileTracingIncludes: {
    "/exercise": ["./levels.yaml"],
    "/api/report": ["./levels.yaml"],
  },
};

export default nextConfig;
