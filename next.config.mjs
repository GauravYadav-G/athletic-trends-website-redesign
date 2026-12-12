export default {
  images: {
    qualities: [55, 65, 75],
  },
  async redirects() {
    return [
      { source: "/product/outdoor-double-lat-pulldown-machine", destination: "/product/double-shoulder-press-at-og-16", permanent: true },
      { source: "/shop", destination: "/equipment", permanent: true },
      { source: "/catalogue", destination: "/equipment", permanent: true },
    ];
  },
};
