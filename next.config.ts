
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  async redirects() {
    return [
      {
        source: "/registry",
        destination: "/join",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
