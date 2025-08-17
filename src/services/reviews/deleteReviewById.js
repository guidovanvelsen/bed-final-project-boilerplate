import { PrismaClient } from "@prisma/client";

const deleteReviewById = async (id) => {
  const prisma = new PrismaClient();
  const review = await prisma.review.deleteMany({
    where: { id },
  });

  return review.count > 0 ? id : null; // With 'deleteMany' gives Prisma a counter back or a null
};

export default deleteReviewById;