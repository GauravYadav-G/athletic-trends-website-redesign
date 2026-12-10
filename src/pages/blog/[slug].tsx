import type { GetStaticPaths, GetStaticProps } from "next";
import { POSTS } from "../../data/blog";
export { default } from "../../views/BlogPost";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: POSTS.map((post) => ({ params: { slug: post.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { slug: params!.slug } });
