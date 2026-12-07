import type { GetStaticPaths, GetStaticProps } from "next";
import { PRODUCTS } from "../../data/catalog";
export { default } from "../../views/Product";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: PRODUCTS.map(item => ({ params: { slug: item.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { slug: params!.slug } });
