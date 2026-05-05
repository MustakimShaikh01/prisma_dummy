import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ==================== USER CRUD ====================

// CREATE User
export async function createUser(email: string, name?: string) {
  try {
    const user = await prisma.user.create({
      data: {
        email,
        name,
      },
    });
    console.log("✓ User created:", user);
    return user;
  } catch (error) {
    console.error("✗ Error creating user:", error);
    throw error;
  }
}

// READ User by ID
export async function getUserById(id: number) {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: { posts: true },
    });
    console.log("✓ User found:", user);
    return user;
  } catch (error) {
    console.error("✗ Error finding user:", error);
    throw error;
  }
}

// READ All Users
export async function getAllUsers() {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true },
    });
    console.log("✓ All users retrieved:", users);
    return users;
  } catch (error) {
    console.error("✗ Error retrieving users:", error);
    throw error;
  }
}

// UPDATE User
export async function updateUser(
  id: number,
  data: { email?: string; name?: string }
) {
  try {
    const user = await prisma.user.update({
      where: { id },
      data,
    });
    console.log("✓ User updated:", user);
    return user;
  } catch (error) {
    console.error("✗ Error updating user:", error);
    throw error;
  }
}

// DELETE User
export async function deleteUser(id: number) {
  try {
    const user = await prisma.user.delete({
      where: { id },
    });
    console.log("✓ User deleted:", user);
    return user;
  } catch (error) {
    console.error("✗ Error deleting user:", error);
    throw error;
  }
}

// ==================== POST CRUD ====================

// CREATE Post
export async function createPost(
  title: string,
  authorId: number,
  content?: string,
  published?: boolean
) {
  try {
    const post = await prisma.post.create({
      data: {
        title,
        content,
        published: published || false,
        author: {
          connect: { id: authorId },
        },
      },
      include: { author: true },
    });
    console.log("✓ Post created:", post);
    return post;
  } catch (error) {
    console.error("✗ Error creating post:", error);
    throw error;
  }
}

// READ Post by ID
export async function getPostById(id: number) {
  try {
    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: true, comments: true },
    });
    console.log("✓ Post found:", post);
    return post;
  } catch (error) {
    console.error("✗ Error finding post:", error);
    throw error;
  }
}

// READ All Posts
export async function getAllPosts() {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true, comments: true },
    });
    console.log("✓ All posts retrieved:", posts);
    return posts;
  } catch (error) {
    console.error("✗ Error retrieving posts:", error);
    throw error;
  }
}

// READ Posts by Author
export async function getPostsByAuthor(authorId: number) {
  try {
    const posts = await prisma.post.findMany({
      where: { authorId },
      include: { author: true, comments: true },
    });
    console.log("✓ Posts by author retrieved:", posts);
    return posts;
  } catch (error) {
    console.error("✗ Error retrieving posts:", error);
    throw error;
  }
}

// UPDATE Post
export async function updatePost(
  id: number,
  data: { title?: string; content?: string; published?: boolean }
) {
  try {
    const post = await prisma.post.update({
      where: { id },
      data,
      include: { author: true },
    });
    console.log("✓ Post updated:", post);
    return post;
  } catch (error) {
    console.error("✗ Error updating post:", error);
    throw error;
  }
}

// DELETE Post
export async function deletePost(id: number) {
  try {
    const post = await prisma.post.delete({
      where: { id },
    });
    console.log("✓ Post deleted:", post);
    return post;
  } catch (error) {
    console.error("✗ Error deleting post:", error);
    throw error;
  }
}

// ==================== COMMENT CRUD ====================

// CREATE Comment
export async function createComment(
  text: string,
  postId: number,
  authorId?: number
) {
  try {
    const comment = await prisma.comment.create({
      data: {
        text,
        post: {
          connect: { id: postId },
        },
        ...(authorId && {
          author: {
            connect: { id: authorId },
          },
        }),
      },
      include: { author: true, post: true },
    });
    console.log("✓ Comment created:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error creating comment:", error);
    throw error;
  }
}

// READ Comment by ID
export async function getCommentById(id: number) {
  try {
    const comment = await prisma.comment.findUnique({
      where: { id },
      include: { author: true, post: true },
    });
    console.log("✓ Comment found:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error finding comment:", error);
    throw error;
  }
}

// READ All Comments
export async function getAllComments() {
  try {
    const comments = await prisma.comment.findMany({
      include: { author: true, post: true },
    });
    console.log("✓ All comments retrieved:", comments);
    return comments;
  } catch (error) {
    console.error("✗ Error retrieving comments:", error);
    throw error;
  }
}

// READ Comments by Post
export async function getCommentsByPost(postId: number) {
  try {
    const comments = await prisma.comment.findMany({
      where: { postId },
      include: { author: true },
    });
    console.log("✓ Comments by post retrieved:", comments);
    return comments;
  } catch (error) {
    console.error("✗ Error retrieving comments:", error);
    throw error;
  }
}

// UPDATE Comment
export async function updateComment(id: number, text: string) {
  try {
    const comment = await prisma.comment.update({
      where: { id },
      data: { text },
      include: { author: true, post: true },
    });
    console.log("✓ Comment updated:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error updating comment:", error);
    throw error;
  }
}

// DELETE Comment
export async function deleteComment(id: number) {
  try {
    const comment = await prisma.comment.delete({
      where: { id },
    });
    console.log("✓ Comment deleted:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error deleting comment:", error);
    throw error;
  }
}
