import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const user1 = await prisma.user.create({
    data: {
      email: "alice@example.com",
      name: "Alice Johnson",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "bob@example.com",
      name: "Bob Smith",
    },
  });

  const user3 = await prisma.user.create({
    data: {
      email: "charlie@example.com",
      name: "Charlie Brown",
    },
  });

  console.log("✓ Users created");

  // Create posts
  const post1 = await prisma.post.create({
    data: {
      title: "Getting Started with Prisma",
      content:
        "Prisma is an ORM that makes database access easy and type-safe.",
      published: true,
      author: {
        connect: { id: user1.id },
      },
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "PostgreSQL Best Practices",
      content: "Learn how to optimize your PostgreSQL databases for performance.",
      published: true,
      author: {
        connect: { id: user2.id },
      },
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "TypeScript Tips",
      content: "Improve your TypeScript skills with these helpful tips.",
      published: false,
      author: {
        connect: { id: user1.id },
      },
    },
  });

  console.log("✓ Posts created");

  // Create comments
  await prisma.comment.create({
    data: {
      text: "Great article! Very helpful.",
      post: {
        connect: { id: post1.id },
      },
      author: {
        connect: { id: user2.id },
      },
    },
  });

  await prisma.comment.create({
    data: {
      text: "I learned a lot from this post.",
      post: {
        connect: { id: post1.id },
      },
      author: {
        connect: { id: user3.id },
      },
    },
  });

  await prisma.comment.create({
    data: {
      text: "Thanks for sharing your knowledge!",
      post: {
        connect: { id: post2.id },
      },
      author: {
        connect: { id: user1.id },
      },
    },
  });

  console.log("✓ Comments created");
  console.log("✅ Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
