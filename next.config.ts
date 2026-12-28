import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/apply",
        destination: "https://forms.gle/L8Pks6BRwxJZcAk97",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
