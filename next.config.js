/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects() {
    return [
      // The yoga page used to live at /my-yoga-journey; keep old links working.
      {
        source: "/my-yoga-journey",
        destination: "/breathe-move-fly",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
