import { join, resolve } from "path";

const cspHeader = `
    default-src 'self' https: data: blob: 'unsafe-inline' 'unsafe-eval';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' https:;
    style-src 'self' 'unsafe-inline' https:;
    img-src 'self' blob: data: https: http:;
    font-src 'self' https: data:;
    connect-src 'self' https: http: ws: wss:;
    object-src 'none';
    frame-src 'self' https: http:;
    base-uri 'self';
    form-action 'self' https:;
    frame-ancestors *;
`
  .replace(/\s{2,}/g, " ")
  .trim();

/** @type {import('next').NextConfig} */
const emailDirName = resolve(process.cwd(), "lib/email");
const helperDirName = join(emailDirName, "helpersHbs");

const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: [
      "mongoose",
      "sharp",
      "bcryptjs",
      "handlebars",
      "node-mailjet",
    ],
    optimizePackageImports: ["lucide-react"],
  },
  webpack: (config, { dev }) => {
    config.module.rules.push({
      test: /\.hbs$/,
      include: [emailDirName],
      use: [
        {
          loader: "handlebars-loader",
          options: {
            strict: true,
            noEscape: true,
            helperDirs: [helperDirName],
          },
        },
      ],
    });

    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/.next/**",
          "**/__tests__/**",
        ],
      };
    }

    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader,
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
