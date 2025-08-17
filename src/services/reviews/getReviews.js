import { PrismaClient } from "@prisma/client";

export async function getReviews() {
  const prisma = new PrismaClient();
  return prisma.review.findMany();
}

export default getReviews;