/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Type-checking stays ON deliberately: this sandbox exists to prove that a bad edit
  // fails the build, and `Type error:` is the signature the failure classifier keys on.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
