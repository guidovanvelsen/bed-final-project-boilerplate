import { PrismaClient } from "@prisma/client";

const updateReviewById = async (id, updatedUser) => {
  const prisma = new PrismaClient();
  const review = await prisma.review.updateMany({
    where: { id },
    data: updatedUser,
  });

  return review.count > 0 ? id : null; // With 'updateMany' gives Prisma a counter back or a null
};

export default updateReviewById;
