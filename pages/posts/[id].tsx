import matter from 'gray-matter';

import PostPage from '@/components/PostPage';
import { getPostIds, readPost } from '@/config/posts';

export default PostPage;

export async function getStaticPaths() {
  return {
    paths: getPostIds().map((id) => ({ params: { id } })),
    fallback: false,
  };
}

export async function getStaticProps({ params: { id } }: { params: { id: string } }) {
  const { data, content } = matter(readPost(id, 'en'));
  return { props: { data, content } };
}
