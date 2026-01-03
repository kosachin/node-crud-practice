import { readPosts, writePost } from './postHandler';
import { Post } from './types';

const getAllPosts = async () => {
  return await readPosts();
};

const createPost = async (post: Post) => {
  const posts = await readPosts();
  await writePost([...posts, { ...post, id: posts[posts.length - 1].id++ }]);
};

const getPostById = async (id: number) => {
  const posts = await readPosts();
  const post = posts.find((post: Post) => post?.id === id);
  if (post === -1) {
    return null;
  }
  return post;
};

const updatePostById = async (id: number, post: Post) => {
  const posts = await readPosts();
  posts.map((post: Post) => {
    if (post?.id === id) {
      return { ...post };
    }
    return post;
  });
  return post;
};

const deletePostById = async (id: number) => {
  const posts = await readPosts();
  posts.filter((post: Post) => post?.id !== id);
};
