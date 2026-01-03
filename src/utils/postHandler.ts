import fs from 'fs/promises';
import path from 'path';

import { Post } from './types';

const POSTS_FILE = path.join(__dirname, '..', 'data', 'posts.json');

const ensurePostsDir = async () => {
  const dirPath = path.join(__dirname, '..', 'data');
  try {
    await fs.access(dirPath);
  } catch (err) {
    await fs.mkdir(dirPath);
  }
};

const readPosts = async () => {
  try {
    await ensurePostsDir();
    const posts = await fs.readFile(POSTS_FILE, 'utf-8');
    return JSON.parse(posts);
  } catch (err) {
    return [];
  }
};

const writePost = async (posts: Post[]) => {
  try {
    await ensurePostsDir();
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));
    return true;
  } catch (err) {
    return false;
  }
};

export { readPosts, writePost };
