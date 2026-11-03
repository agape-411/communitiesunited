import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  async redirects() {
    return [
      {
        source: "/join",
        destination: "/",
        permanent: true,
      },
      {
        source: "/technology-campus",
        destination: "/",
        permanent: true,
      },
      {
        source: "/facts",
        destination: "/",
        permanent: true,
      },
      {
        source: "/registry",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
