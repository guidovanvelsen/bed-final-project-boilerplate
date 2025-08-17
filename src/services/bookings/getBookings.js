import { PrismaClient } from "@prisma/client";

export async function getBookings(userId) {
  const prisma = new PrismaClient();

  const filters = {};

  if (userId) {
    filters.userId = { equals: userId };
  }
  
  return prisma.booking.findMany({
    where: filters,
  });
}

export default getBookings;
