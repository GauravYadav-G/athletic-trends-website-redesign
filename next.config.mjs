export default {
  async redirects() {
    return [{ source: "/catalogue", destination: "/shop", permanent: true }];
  },
};
