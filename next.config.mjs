export default {
  images: {
    qualities: [55, 65, 75],
  },
  async redirects() {
    return [
      { source: "/shop", destination: "/equipment", permanent: true },
      { source: "/catalogue", destination: "/equipment", permanent: true },
    ];
  },
};
