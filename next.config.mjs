export default {
  async redirects() {
    return [
      { source: "/shop", destination: "/equipment", permanent: true },
      { source: "/catalogue", destination: "/equipment", permanent: true },
    ];
  },
};
