import {
  createUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
  createPost,
  getPostById,
  getAllPosts,
  getPostsByAuthor,
  updatePost,
  deletePost,
  createComment,
  getCommentById,
  getAllComments,
  getCommentsByPost,
  updateComment,
  deleteComment,
} from "./crud";

async function main() {
  console.log("🚀 Prisma CRUD Application Demo\n");

  try {
    // ==================== USER OPERATIONS ====================
    console.log("\n📝 USER OPERATIONS\n");

    // Create a user
    const newUser = await createUser("john@example.com", "John Doe");

    // Get user by ID
    await getUserById(newUser.id);

    // Get all users
    await getAllUsers();

    // Update user
    await updateUser(newUser.id, { name: "John Smith" });

    // ==================== POST OPERATIONS ====================
    console.log("\n📝 POST OPERATIONS\n");

    // Create a post
    const newPost = await createPost(
      "My First Post",
      newUser.id,
      "This is my first post using Prisma!",
      true
    );

    // Get post by ID
    await getPostById(newPost.id);

    // Get all posts
    await getAllPosts();

    // Get posts by author
    await getPostsByAuthor(newUser.id);

    // Update post
    await updatePost(newPost.id, {
      content: "This is my updated post!",
    });

    // ==================== COMMENT OPERATIONS ====================
    console.log("\n📝 COMMENT OPERATIONS\n");

    // Create a comment
    const newComment = await createComment(
      "Great post!",
      newPost.id,
      newUser.id
    );

    // Get comment by ID
    await getCommentById(newComment.id);

    // Get all comments
    await getAllComments();

    // Get comments by post
    await getCommentsByPost(newPost.id);

    // Update comment
    await updateComment(newComment.id, "Excellent post!");

    // ==================== CLEANUP ====================
    console.log("\n🧹 CLEANUP\n");

    // Delete comment
    await deleteComment(newComment.id);

    // Delete post
    await deletePost(newPost.id);

    // Delete user
    await deleteUser(newUser.id);

    console.log("\n✅ Demo completed successfully!");
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

main();
