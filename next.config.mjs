/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export so the UI can be bundled into the Electron desktop app and
  // served as plain files. No server features (route handlers / server actions)
  // are used, so this is safe.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
