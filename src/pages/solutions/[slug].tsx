import type { GetStaticPaths, GetStaticProps } from "next";
import { SOLUTIONS } from "../../data/catalog";
export { default } from "../../views/Solutions";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: SOLUTIONS.map(item => ({ params: { slug: item.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { slug: params!.slug } });
